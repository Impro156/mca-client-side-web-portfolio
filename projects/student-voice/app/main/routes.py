from flask import Blueprint, render_template
from flask_login import current_user, login_required
from sqlalchemy import func

from app.extensions import db
from app.models import Grievance, Notification
from app.security import STAFF_ROLES

main_bp = Blueprint("main", __name__)


@main_bp.route("/")
def index():
    return render_template("index.html")


@main_bp.route("/about")
def about():
    return render_template("about.html")


@main_bp.route("/privacy")
def privacy():
    return render_template("privacy.html")


@main_bp.route("/dashboard")
@login_required
def dashboard():
    if current_user.role in STAFF_ROLES:
        query = Grievance.query
        if current_user.role == "officer":
            query = query.filter(Grievance.assigned_to_id == current_user.id)
        elif current_user.role == "moderator":
            query = query.filter(Grievance.department_id == current_user.department_id) \
                if current_user.department_id else query.filter(db.false())
        total = query.count()
        status_counts = dict(db.session.query(Grievance.status, func.count(Grievance.id))
                             .filter(Grievance.id.in_(query.with_entities(Grievance.id)))
                             .group_by(Grievance.status).all())
        recent = query.order_by(Grievance.created_at.desc()).limit(8).all()
        return render_template("dashboard.html", staff=True, total=total, status_counts=status_counts, recent=recent)
    own = Grievance.query.filter_by(submitter_id=current_user.id, anonymous=False)
    return render_template("dashboard.html", staff=False, total=own.count(),
                           status_counts=dict(db.session.query(Grievance.status, func.count(Grievance.id))
                                              .filter(Grievance.submitter_id == current_user.id,
                                                      Grievance.anonymous.is_(False))
                                              .group_by(Grievance.status).all()),
                           recent=own.order_by(Grievance.created_at.desc()).limit(8).all())


@main_bp.route("/notifications")
@login_required
def notifications():
    items = Notification.query.filter_by(user_id=current_user.id).order_by(Notification.created_at.desc()).limit(100).all()
    return render_template("notifications.html", notifications=items)
