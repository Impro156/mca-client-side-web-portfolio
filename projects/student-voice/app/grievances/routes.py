import hashlib
import hmac
import os

from flask import Blueprint, abort, current_app, flash, redirect, render_template, request, send_from_directory, url_for
from flask_login import current_user, login_required

from app.extensions import db
from app.extensions import limiter
from app.forms import CommentForm, EscalationForm, GrievanceForm, NoteForm, StatusForm, TrackingForm
from app.models import (AuditLog, Attachment, Comment, Department, EscalationRecord, EscalationRule,
                        Grievance, GrievanceCategory, InternalNote, Notification, User)
from app.security import MANAGEMENT_ROLES, STAFF_ROLES, can_access, get_accessible_grievance
from app.services import (ALLOWED_TRANSITIONS, apply_sla, assign_grievance, make_tracking_code,
                          save_attachment, update_status)

grievances_bp = Blueprint("grievances", __name__)


@grievances_bp.route("/")
@login_required
def index():
    query = Grievance.query
    if current_user.role == "student":
        query = query.filter(Grievance.submitter_id == current_user.id, Grievance.anonymous.is_(False))
    elif current_user.role == "officer":
        query = query.filter(Grievance.assigned_to_id == current_user.id)
    elif current_user.role == "moderator":
        query = query.filter(Grievance.department_id == current_user.department_id) \
            if current_user.department_id else query.filter(db.false())
    elif current_user.role != "admin":
        query = query.filter(db.false())
    status = request.args.get("status", "")
    search = request.args.get("q", "").strip()[:100]
    if status:
        query = query.filter(Grievance.status == status)
    if search:
        query = query.filter(Grievance.title.ilike(f"%{search}%"))
    reports = query.order_by(Grievance.created_at.desc()).paginate(page=request.args.get("page", 1, type=int), per_page=15)
    return render_template("grievances/index.html", reports=reports, status=status, search=search)


@grievances_bp.route("/new", methods=["GET", "POST"])
@login_required
def create():
    form = GrievanceForm()
    categories = GrievanceCategory.query.filter_by(active=True).order_by(GrievanceCategory.name).all()
    departments = Department.query.filter_by(active=True).order_by(Department.name).all()
    form.category_id.choices = [(item.id, item.name) for item in categories]
    form.department_id.choices = [(item.id, item.name) for item in departments]
    if form.validate_on_submit():
        category = db.session.get(GrievanceCategory, form.category_id.data)
        if not category or not category.active:
            abort(400)
        tracking_code, token_hash = None, None
        if form.anonymous.data:
            tracking_code, token_hash = make_tracking_code()
        grievance = Grievance(
            title=form.title.data.strip(), description=form.description.data.strip(),
            location=(form.location.data or "").strip() or None, priority=form.priority.data,
            anonymous=bool(form.anonymous.data), confidentiality="restricted" if category.sensitive else "standard",
            submitter_id=None if form.anonymous.data else current_user.id,
            category_id=form.category_id.data, department_id=form.department_id.data,
            tracking_token_hash=token_hash,
        )
        if grievance.anonymous:
            grievance.ticket = f"SV-{__import__('secrets').token_hex(5).upper()}"
        sla_rule = EscalationRule.query.filter_by(active=True).order_by(EscalationRule.level).first()
        apply_sla(grievance, sla_rule.sla_hours if sla_rule else 72)
        db.session.add(grievance)
        db.session.flush()
        from app.models import GrievanceStatusHistory
        db.session.add(GrievanceStatusHistory(grievance_id=grievance.id, actor_id=None,
                                              old_status=None, new_status="submitted", reason="Report received"))
        db.session.add(AuditLog(actor_id=None if grievance.anonymous else current_user.id,
                                grievance_id=grievance.id, action="report_created",
                                detail="Anonymous report" if grievance.anonymous else "Identified report"))
        if not grievance.anonymous:
            db.session.add(Notification(user_id=current_user.id, grievance_id=grievance.id,
                                        message=f"Your report {grievance.ticket} was received."))
        try:
            upload = form.evidence.data
            if upload and upload.filename:
                save_attachment(upload, grievance, current_user)
            db.session.commit()
        except ValueError as exc:
            db.session.rollback()
            flash(str(exc), "danger")
            return render_template("grievances/new.html", form=form)
        if grievance.anonymous:
            return render_template("grievances/created_anonymous.html", ticket=grievance.ticket,
                                   tracking_code=tracking_code)
        flash(f"Report {grievance.ticket} submitted.", "success")
        return redirect(url_for("grievances.detail", grievance_id=grievance.id))
    return render_template("grievances/new.html", form=form)


@grievances_bp.route("/<int:grievance_id>")
@login_required
def detail(grievance_id):
    grievance = get_accessible_grievance(grievance_id)
    form = CommentForm()
    notes = InternalNote.query.filter_by(grievance_id=grievance.id).order_by(InternalNote.created_at.desc()).all() \
        if current_user.role in STAFF_ROLES else []
    staff = current_user.role in STAFF_ROLES
    staff_users = []
    if current_user.role in MANAGEMENT_ROLES:
        staff_query = User.query.filter(User.role.in_(STAFF_ROLES), User.active.is_(True))
        if current_user.role != "admin":
            staff_query = staff_query.filter_by(department_id=current_user.department_id)
        staff_users = staff_query.order_by(User.name).all()
    return render_template("grievances/detail.html", grievance=grievance, form=form, notes=notes,
                           status_form=StatusForm(), note_form=NoteForm(), escalation_form=EscalationForm(),
                           staff_users=staff_users,
                           can_manage=staff and current_user.role != "officer" or
                           current_user.role == "officer" and grievance.assigned_to_id == current_user.id)


@grievances_bp.route("/<int:grievance_id>/comment", methods=["POST"])
@login_required
def comment(grievance_id):
    grievance = get_accessible_grievance(grievance_id)
    form = CommentForm()
    if form.validate_on_submit():
        db.session.add(Comment(grievance_id=grievance.id, author_id=current_user.id,
                               body=form.body.data.strip(), official=current_user.role in STAFF_ROLES))
        if not grievance.anonymous and grievance.submitter_id and current_user.id != grievance.submitter_id:
            db.session.add(Notification(user_id=grievance.submitter_id, grievance_id=grievance.id,
                                        message=f"There is an update on report {grievance.ticket}."))
        db.session.commit()
        flash("Update added.", "success")
    return redirect(url_for("grievances.detail", grievance_id=grievance.id))


@grievances_bp.route("/<int:grievance_id>/status", methods=["POST"])
@login_required
def status(grievance_id):
    grievance = get_accessible_grievance(grievance_id)
    if current_user.role not in STAFF_ROLES:
        abort(403)
    form = StatusForm()
    if form.validate_on_submit():
        if form.status.data not in ALLOWED_TRANSITIONS.get(grievance.status, set()):
            flash(f"That status change is not allowed from {grievance.status.replace('_', ' ')}.", "danger")
        else:
            if form.status.data == "resolved":
                grievance.resolution_summary = (form.resolution_summary.data or "").strip() or None
            update_status(grievance, form.status.data, current_user, form.reason.data)
            db.session.commit()
            flash("Report status updated.", "success")
    return redirect(url_for("grievances.detail", grievance_id=grievance.id))


@grievances_bp.route("/<int:grievance_id>/reopen", methods=["POST"])
@login_required
def reopen(grievance_id):
    grievance = get_accessible_grievance(grievance_id)
    if current_user.role != "student" or grievance.anonymous or grievance.status != "resolved":
        abort(403)
    update_status(grievance, "in_progress", current_user, "Student requested that this resolved report be reopened.")
    db.session.commit()
    flash("The report has been reopened for follow-up.", "success")
    return redirect(url_for("grievances.detail", grievance_id=grievance.id))


@grievances_bp.route("/<int:grievance_id>/note", methods=["POST"])
@login_required
def note(grievance_id):
    grievance = get_accessible_grievance(grievance_id)
    if current_user.role not in STAFF_ROLES:
        abort(403)
    form = NoteForm()
    if form.validate_on_submit():
        db.session.add(InternalNote(grievance_id=grievance.id, author_id=current_user.id, body=form.body.data.strip()))
        db.session.add(AuditLog(actor_id=current_user.id, grievance_id=grievance.id, action="internal_note_added"))
        db.session.commit()
        flash("Internal note saved.", "success")
    return redirect(url_for("grievances.detail", grievance_id=grievance.id))


@grievances_bp.route("/<int:grievance_id>/assign", methods=["POST"])
@login_required
def assign(grievance_id):
    grievance = get_accessible_grievance(grievance_id)
    if current_user.role not in MANAGEMENT_ROLES:
        abort(403)
    try:
        user_id = int(request.form.get("user_id", ""))
    except ValueError:
        abort(400)
    assignee = db.session.get(User, user_id)
    if not assignee or assignee.role not in STAFF_ROLES or (
        current_user.role != "admin" and assignee.department_id != current_user.department_id
    ):
        abort(403)
    assign_grievance(grievance, assignee, current_user, request.form.get("reason", "")[:500])
    db.session.commit()
    flash("Report assigned.", "success")
    return redirect(url_for("grievances.detail", grievance_id=grievance.id))


@grievances_bp.route("/<int:grievance_id>/escalate", methods=["POST"])
@login_required
def escalate(grievance_id):
    grievance = get_accessible_grievance(grievance_id)
    if current_user.role not in STAFF_ROLES:
        abort(403)
    form = EscalationForm()
    if form.validate_on_submit():
        rule = EscalationRule.query.filter_by(active=True).order_by(EscalationRule.level).first()
        if grievance.status != "escalated":
            update_status(grievance, "escalated", current_user, form.reason.data)
        if grievance.status == "escalated" or "escalated" in ALLOWED_TRANSITIONS.get(grievance.status, set()):
            db.session.add(EscalationRecord(grievance_id=grievance.id, rule_id=rule.id if rule else None,
                                            actor_id=current_user.id, reason=form.reason.data.strip()))
            db.session.add(AuditLog(actor_id=current_user.id, grievance_id=grievance.id,
                                    action="escalated", detail="Escalation recorded."))
            db.session.commit()
            flash("Escalation recorded.", "success")
        else:
            flash("This report cannot be escalated from its current status.", "danger")
    return redirect(url_for("grievances.detail", grievance_id=grievance.id))


@grievances_bp.route("/track", methods=["GET", "POST"])
@limiter.limit("10 per 15 minutes")
def track():
    form = TrackingForm()
    if form.validate_on_submit():
        grievance = Grievance.query.filter_by(ticket=form.ticket.data.strip().upper(), anonymous=True).first()
        supplied_hash = hashlib.sha256(form.tracking_code.data.encode("utf-8")).hexdigest()
        if grievance and grievance.tracking_token_hash and hmac.compare_digest(grievance.tracking_token_hash, supplied_hash):
            reply = (form.body.data or "").strip()
            if reply:
                db.session.add(Comment(grievance_id=grievance.id, author_id=None, body=reply, official=False))
                db.session.add(AuditLog(actor_id=None, grievance_id=grievance.id,
                                        action="anonymous_reply_added", detail="Anonymous reporter replied."))
                if grievance.assigned_to_id:
                    db.session.add(Notification(user_id=grievance.assigned_to_id, grievance_id=grievance.id,
                                                message=f"Anonymous report {grievance.ticket} has a new update."))
                db.session.commit()
                flash("Your anonymous update was added.", "success")
            return render_template("grievances/track_detail.html", grievance=grievance, form=form)
        flash("Ticket or private tracking code not recognized.", "danger")
    return render_template("grievances/track.html", form=form)


@grievances_bp.route("/attachments/<int:attachment_id>")
@login_required
def download(attachment_id):
    attachment = Attachment.query.get_or_404(attachment_id)
    report = db.session.get(Grievance, attachment.grievance_id)
    if report is None or not can_access(report):
        abort(404)
    return send_from_directory(current_app.config["UPLOAD_FOLDER"], attachment.storage_name,
                               as_attachment=True, download_name=os.path.basename(attachment.original_name))
