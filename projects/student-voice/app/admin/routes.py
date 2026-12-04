from flask import Blueprint, abort, flash, redirect, render_template, request, url_for
from flask_login import current_user
from sqlalchemy import func
from datetime import datetime, timedelta, timezone

from app.extensions import db
from app.models import (AuditLog, Department, EscalationRule, Grievance, GrievanceCategory,
                        User)
from app.security import roles_required

admin_bp = Blueprint("admin", __name__)


@admin_bp.route("/")
@roles_required("admin", "moderator")
def dashboard():
    query = Grievance.query
    if current_user.role == "moderator":
        query = query.filter_by(department_id=current_user.department_id) \
            if current_user.department_id else query.filter(db.false())
    metrics = {
        "total": query.count(),
        "open": query.filter(Grievance.status.notin_(("resolved", "closed"))).count(),
        "resolved": query.filter(Grievance.status == "resolved").count(),
        "overdue": query.filter(Grievance.due_at < datetime.now(timezone.utc),
                                Grievance.status.notin_(("resolved", "closed"))).count(),
    }
    resolved_query = query.filter(Grievance.resolved_at.is_not(None))
    if db.engine.dialect.name == "sqlite":
        average_hours = resolved_query.with_entities(func.avg(
            (func.julianday(Grievance.resolved_at) - func.julianday(Grievance.created_at)) * 24
        )).scalar()
        month_expression = func.strftime("%Y-%m", Grievance.resolved_at)
        trend_rows = (query.filter(Grievance.resolved_at >= datetime.now(timezone.utc) - timedelta(days=180))
                      .with_entities(month_expression, func.count(Grievance.id))
                      .group_by(month_expression).order_by(month_expression).all())
        resolution_trend = [
            (datetime.strptime(month, "%Y-%m").strftime("%b %Y"), count)
            for month, count in trend_rows
        ]
    else:
        average_hours = resolved_query.with_entities(func.avg(func.extract(
            "epoch", Grievance.resolved_at - Grievance.created_at) / 3600)).scalar()
        trend_rows = (query.filter(Grievance.resolved_at >= datetime.now(timezone.utc) - timedelta(days=180))
                      .with_entities(func.date_trunc("month", Grievance.resolved_at), func.count(Grievance.id))
                      .group_by(func.date_trunc("month", Grievance.resolved_at))
                      .order_by(func.date_trunc("month", Grievance.resolved_at)).all())
        resolution_trend = [(month.strftime("%b %Y"), count) for month, count in trend_rows]
    metrics["average_hours"] = float(average_hours) if average_hours is not None else None
    categories = [(name, count) for name, count in
                  db.session.query(GrievanceCategory.name, func.count(Grievance.id))
                  .join(Grievance, Grievance.category_id == GrievanceCategory.id)
                  .group_by(GrievanceCategory.name).order_by(func.count(Grievance.id).desc()).all()]
    recent_audit = AuditLog.query.order_by(AuditLog.created_at.desc()).limit(20).all() if current_user.role == "admin" else []
    return render_template("admin/dashboard.html", metrics=metrics, categories=categories,
                           resolution_trend=resolution_trend, recent_audit=recent_audit)


@admin_bp.route("/users", methods=["GET", "POST"])
@roles_required("admin")
def users():
    if request.method == "POST":
        try:
            user = db.session.get(User, int(request.form.get("user_id", "")))
        except ValueError:
            abort(400)
        role = request.form.get("role", "")
        if not user or role not in {"student", "officer", "moderator", "admin"}:
            abort(400)
        if user.id == current_user.id and role != "admin":
            flash("You cannot remove your own administrator access.", "danger")
        elif user.id == current_user.id and request.form.get("active") != "on":
            flash("You cannot suspend your own administrator account.", "danger")
        else:
            user.role = role
            user.active = request.form.get("active") == "on"
            department_id = request.form.get("department_id", "")
            if department_id:
                try:
                    department = db.session.get(Department, int(department_id))
                except ValueError:
                    abort(400)
                if not department:
                    abort(400)
                user.department_id = department.id
            else:
                user.department_id = None
            db.session.add(AuditLog(actor_id=current_user.id, action="user_account_updated",
                                    detail=f"Role and account access updated for user {user.id}."))
            db.session.commit()
            flash("User role updated.", "success")
        return redirect(url_for("admin.users"))
    return render_template("admin/users.html", users=User.query.order_by(User.created_at.desc()).all(),
                           departments=Department.query.order_by(Department.name).all())


@admin_bp.route("/departments", methods=["GET", "POST"])
@roles_required("admin")
def departments():
    if request.method == "POST":
        name = request.form.get("name", "").strip()
        if not name or len(name) > 120:
            flash("Enter a department name of 1 to 120 characters.", "danger")
        elif Department.query.filter_by(name=name).first():
            flash("That department already exists.", "danger")
        else:
            db.session.add(Department(name=name, description=request.form.get("description", "").strip()[:500]))
            db.session.add(AuditLog(actor_id=current_user.id, action="department_created", detail=name))
            db.session.commit()
            flash("Department added.", "success")
        return redirect(url_for("admin.departments"))
    return render_template("admin/departments.html", departments=Department.query.order_by(Department.name).all())


@admin_bp.route("/categories", methods=["GET", "POST"])
@roles_required("admin")
def categories():
    if request.method == "POST":
        name = request.form.get("name", "").strip()
        if not name or len(name) > 120:
            flash("Enter a category name of 1 to 120 characters.", "danger")
        elif GrievanceCategory.query.filter_by(name=name).first():
            flash("That category already exists.", "danger")
        else:
            db.session.add(GrievanceCategory(name=name, sensitive=request.form.get("sensitive") == "on"))
            db.session.add(AuditLog(actor_id=current_user.id, action="category_created", detail=name))
            db.session.commit()
            flash("Category added.", "success")
        return redirect(url_for("admin.categories"))
    return render_template("admin/categories.html", categories=GrievanceCategory.query.order_by(GrievanceCategory.name).all())


@admin_bp.route("/escalation", methods=["GET", "POST"])
@roles_required("admin")
def escalation():
    if request.method == "POST":
        try:
            level = int(request.form.get("level", ""))
            hours = int(request.form.get("sla_hours", ""))
        except ValueError:
            abort(400)
        name = request.form.get("name", "").strip()
        target_role = request.form.get("target_role", "")
        if not name or len(name) > 120 or level < 1 or hours < 1 or target_role not in {"officer", "moderator", "admin"}:
            flash("Provide a valid level, name, SLA, and target role.", "danger")
        elif EscalationRule.query.filter_by(level=level).first():
            flash("That escalation level already exists.", "danger")
        else:
            db.session.add(EscalationRule(name=name, level=level, sla_hours=hours, target_role=target_role))
            db.session.add(AuditLog(actor_id=current_user.id, action="escalation_rule_created",
                                    detail=f"Escalation level {level} configured."))
            db.session.commit()
            flash("Escalation rule added.", "success")
        return redirect(url_for("admin.escalation"))
    return render_template("admin/escalation.html", rules=EscalationRule.query.order_by(EscalationRule.level).all())


@admin_bp.route("/audit")
@roles_required("admin")
def audit():
    page = AuditLog.query.order_by(AuditLog.created_at.desc()).paginate(
        page=request.args.get("page", 1, type=int), per_page=30)
    return render_template("admin/audit.html", page=page)


@admin_bp.route("/overdue")
@roles_required("admin", "moderator")
def overdue():
    query = Grievance.query.filter(Grievance.due_at < db.func.now(),
                                   Grievance.status.notin_(("resolved", "closed")))
    if current_user.role == "moderator" and current_user.department_id:
        query = query.filter_by(department_id=current_user.department_id)
    return render_template("grievances/index.html", reports=query.order_by(Grievance.due_at).paginate(
        page=request.args.get("page", 1, type=int), per_page=15), status="", search="", overdue=True)
