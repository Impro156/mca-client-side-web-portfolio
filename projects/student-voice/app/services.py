import hashlib
import os
import secrets
from datetime import timedelta

from flask import current_app
from werkzeug.utils import secure_filename

from app.extensions import db
from app.models import AuditLog, Attachment, GrievanceAssignment, GrievanceStatusHistory, Notification, utcnow

ALLOWED_TRANSITIONS = {
    "submitted": {"under_review", "assigned"},
    "under_review": {"assigned", "in_progress", "awaiting_information", "escalated"},
    "assigned": {"in_progress", "awaiting_information", "escalated"},
    "in_progress": {"awaiting_information", "resolved", "escalated"},
    "awaiting_information": {"in_progress", "resolved", "escalated"},
    "escalated": {"assigned", "in_progress", "resolved"},
    "resolved": {"closed", "in_progress"},
    "closed": set(),
}


def make_tracking_code():
    raw_token = secrets.token_urlsafe(32)
    return raw_token, hashlib.sha256(raw_token.encode("utf-8")).hexdigest()


def update_status(grievance, new_status, actor, reason=None):
    if new_status not in ALLOWED_TRANSITIONS.get(grievance.status, set()):
        raise ValueError(f"Transition from {grievance.status} to {new_status} is not allowed.")
    previous = grievance.status
    grievance.status = new_status
    grievance.updated_at = utcnow()
    if new_status == "resolved":
        grievance.resolved_at = utcnow()
    elif new_status == "in_progress" and previous == "resolved":
        grievance.resolved_at = None
    elif new_status == "closed":
        grievance.closed_at = utcnow()
    db.session.add(GrievanceStatusHistory(grievance=grievance, actor_id=actor.id,
                                         old_status=previous, new_status=new_status, reason=reason))
    db.session.add(AuditLog(actor_id=actor.id, grievance_id=grievance.id, action="status_changed",
                            detail=f"{previous} -> {new_status}"))
    if not grievance.anonymous and grievance.submitter_id:
        db.session.add(Notification(user_id=grievance.submitter_id, grievance_id=grievance.id,
                                    message=f"Your report {grievance.ticket} status changed to {new_status.replace('_', ' ')}."))


def assign_grievance(grievance, assignee, actor, reason=None):
    if assignee.role not in {"officer", "moderator", "admin"}:
        raise ValueError("Reports can only be assigned to authorized staff.")
    grievance.assigned_to_id = assignee.id
    if grievance.status in {"submitted", "under_review"}:
        update_status(grievance, "assigned", actor, reason)
    db.session.add(GrievanceAssignment(grievance_id=grievance.id, assigned_to_id=assignee.id,
                                       assigned_by_id=actor.id, reason=reason))
    db.session.add(AuditLog(actor_id=actor.id, grievance_id=grievance.id, action="assigned",
                            detail="Report assigned to authorized staff."))
    db.session.add(Notification(user_id=assignee.id, grievance_id=grievance.id,
                                message=f"Report {grievance.ticket} has been assigned to you."))


def save_attachment(upload, grievance, actor):
    filename = secure_filename(upload.filename or "")
    extension = filename.rsplit(".", 1)[-1].lower() if "." in filename else ""
    if not filename or extension not in current_app.config["ALLOWED_EXTENSIONS"]:
        raise ValueError("Only PNG, JPG, GIF, WEBP, and PDF files are allowed.")
    content = upload.read()
    if not content:
        raise ValueError("The selected attachment is empty.")
    if len(content) > current_app.config["MAX_CONTENT_LENGTH"]:
        raise ValueError("The attachment exceeds the maximum allowed size.")
    if extension == "pdf" and not content.startswith(b"%PDF-"):
        raise ValueError("The selected file is not a valid PDF.")
    if extension in {"png", "jpg", "jpeg", "gif", "webp"} and not content.startswith(
        (b"\x89PNG\r\n\x1a\n", b"\xff\xd8\xff", b"GIF87a", b"GIF89a", b"RIFF")
    ):
        raise ValueError("The selected file is not a recognized image.")
    storage_name = secrets.token_hex(24) + "." + extension
    path = current_app.config["UPLOAD_FOLDER"]
    with open(os.path.join(path, storage_name), "wb") as destination:
        destination.write(content)
    upload.stream.seek(0)
    stored_original_name = f"anonymous-evidence.{extension}" if grievance.anonymous else filename[:255]
    attachment = Attachment(grievance_id=grievance.id, storage_name=storage_name,
                            original_name=stored_original_name, mime_type=upload.mimetype or "application/octet-stream",
                            uploaded_by_id=None if grievance.anonymous else actor.id)
    db.session.add(attachment)
    return attachment


def apply_sla(grievance, hours=72):
    grievance.due_at = utcnow() + timedelta(hours=hours)
