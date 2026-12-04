from functools import wraps

from flask import abort
from flask_login import current_user, login_required

from app.models import Grievance

STAFF_ROLES = {"officer", "moderator", "admin"}
MANAGEMENT_ROLES = {"moderator", "admin"}


def roles_required(*roles):
    def decorate(view):
        @wraps(view)
        @login_required
        def wrapped(*args, **kwargs):
            if current_user.role not in roles:
                abort(403)
            return view(*args, **kwargs)
        return wrapped
    return decorate


def can_access(grievance):
    if current_user.is_anonymous:
        return False
    if current_user.role == "admin":
        return True
    if current_user.role in MANAGEMENT_ROLES:
        return current_user.role == "moderator" and current_user.department_id is not None and \
            grievance.department_id == current_user.department_id
    if current_user.role == "officer":
        return grievance.assigned_to_id == current_user.id
    return not grievance.anonymous and grievance.submitter_id == current_user.id


def get_accessible_grievance(grievance_id):
    grievance = Grievance.query.get_or_404(grievance_id)
    if not can_access(grievance):
        abort(404)
    return grievance
