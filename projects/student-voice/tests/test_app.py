import re
from datetime import datetime, timedelta, timezone

import pytest

from app import create_app
from app.extensions import db
from app.models import (AuditLog, Comment, Department, Grievance, GrievanceCategory,
                        InternalNote, User)
from app.services import ALLOWED_TRANSITIONS, make_tracking_code, update_status


def test_application_supports_sqlite():
    app = create_app({"SQLALCHEMY_DATABASE_URI": "sqlite:///:memory:", "SECRET_KEY": "test"})
    assert app.config["SQLALCHEMY_DATABASE_URI"] == "sqlite:///:memory:"


def test_application_requires_secret_key(monkeypatch):
    monkeypatch.delenv("SECRET_KEY", raising=False)
    monkeypatch.setattr("config.Config.SECRET_KEY", None)
    with pytest.raises(RuntimeError, match="SECRET_KEY is required"):
        create_app({"SQLALCHEMY_DATABASE_URI": "postgresql+psycopg://user:pass@localhost/db"})


def test_registration_creates_student_and_hashes_password(client, app):
    response = client.post("/auth/register", data={
        "name": "A Student", "email": "student@example.edu",
        "password": "correct-horse-battery-12", "confirm_password": "correct-horse-battery-12",
    }, follow_redirects=True)
    assert response.status_code == 200
    with app.app_context():
        user = User.query.filter_by(email="student@example.edu").one()
        assert user.role == "student"
        assert user.password_hash != "correct-horse-battery-12"
        assert user.check_password("correct-horse-battery-12")


def test_staff_page_requires_authorized_role(client):
    response = client.get("/manage/users", follow_redirects=False)
    assert response.status_code in (302, 401)


def test_anonymous_report_has_no_submitter_or_actor_link(client, app):
    with app.app_context():
        student = User(email="student@example.edu", name="A Student", role="student")
        student.set_password("correct-horse-battery-12")
        department = Department(name="Student Services")
        category = GrievanceCategory(name="Suggestions")
        db.session.add_all([student, department, category])
        db.session.commit()
        department_id, category_id = department.id, category.id
    client.post("/auth/login", data={
        "email": "student@example.edu", "password": "correct-horse-battery-12",
    })
    response = client.post("/reports/new", data={
        "title": "Anonymous campus suggestion", "description": "A sufficiently detailed report that meets the minimum length.",
        "department_id": str(department_id), "category_id": str(category_id),
        "priority": "normal", "anonymous": "y",
    })
    assert response.status_code == 200
    assert b"PRIVATE TRACKING CODE" in response.data
    ticket = re.search(rb"SV-[A-F0-9]{10}", response.data).group().decode()
    code = re.search(rb"PRIVATE TRACKING CODE</small><code>([^<]+)", response.data).group(1).decode()
    with app.app_context():
        report = Grievance.query.one()
        assert report.anonymous is True
        assert report.submitter_id is None
        assert report.tracking_token_hash
        assert code not in report.tracking_token_hash
        audit = AuditLog.query.filter_by(action="report_created").one()
        assert audit.actor_id is None
        assert audit.grievance_id == report.id
    tracked = client.post("/reports/track", data={"ticket": ticket, "tracking_code": code})
    assert tracked.status_code == 200
    assert b"Private anonymous report" in tracked.data
    reply = client.post("/reports/track", data={
        "ticket": ticket, "tracking_code": code, "body": "Please share another update when available."
    })
    assert reply.status_code == 200
    assert b"Anonymous reporter" in reply.data
    with app.app_context():
        comment = Comment.query.one()
        assert comment.author_id is None
        assert comment.official is False
        assert AuditLog.query.filter_by(action="anonymous_reply_added").one().actor_id is None


def test_tracking_code_is_random_and_stored_as_hash():
    code, digest = make_tracking_code()
    assert len(code) >= 40
    assert len(digest) == 64
    assert code != digest


def test_status_transition_table_rejects_invalid_transition():
    assert "in_progress" in ALLOWED_TRANSITIONS["assigned"]
    assert "submitted" not in ALLOWED_TRANSITIONS["resolved"]


def test_student_cannot_access_management_routes(client, app):
    with app.app_context():
        user = User(email="student@example.edu", name="A Student", role="student")
        user.set_password("correct-horse-battery-12")
        db.session.add(user)
        db.session.commit()
    client.post("/auth/login", data={"email": "student@example.edu", "password": "correct-horse-battery-12"})
    response = client.get("/manage/users")
    assert response.status_code == 403


def test_admin_dashboard_uses_sqlite_date_queries(client, app):
    with app.app_context():
        administrator = User(email="admin@example.edu", name="Administrator", role="admin")
        administrator.set_password("correct-horse-battery-12")
        department = Department(name="Student Services")
        category = GrievanceCategory(name="Suggestions")
        db.session.add_all([administrator, department, category])
        db.session.flush()
        created_at = datetime.now(timezone.utc) - timedelta(hours=2)
        db.session.add(Grievance(
            title="Resolved issue",
            description="This issue has already been resolved.",
            status="resolved",
            created_at=created_at,
            resolved_at=created_at + timedelta(hours=1),
            department_id=department.id,
            category_id=category.id,
        ))
        db.session.commit()
        expected_month = created_at.strftime("%b %Y").encode()

    client.post("/auth/login", data={
        "email": "admin@example.edu", "password": "correct-horse-battery-12",
    })
    response = client.get("/manage/")
    assert response.status_code == 200
    assert expected_month in response.data


def test_suspended_account_cannot_sign_in(client, app):
    with app.app_context():
        user = User(email="suspended@example.edu", name="Suspended Student", role="student", active=False)
        user.set_password("correct-horse-battery-12")
        db.session.add(user)
        db.session.commit()
    response = client.post("/auth/login", data={
        "email": "suspended@example.edu", "password": "correct-horse-battery-12",
    }, follow_redirects=True)
    assert response.status_code == 200
    assert b"not recognized" in response.data
    with app.app_context():
        assert User.query.filter_by(email="suspended@example.edu").one().is_active is False


def test_internal_notes_are_not_rendered_for_report_owner(client, app):
    with app.app_context():
        student = User(email="student@example.edu", name="A Student", role="student")
        student.set_password("correct-horse-battery-12")
        officer = User(email="officer@example.edu", name="Campus Officer", role="officer")
        officer.set_password("correct-horse-battery-12")
        department = Department(name="Student Services")
        category = GrievanceCategory(name="Suggestions")
        db.session.add_all([student, officer, department, category])
        db.session.flush()
        report = Grievance(title="Study room lighting", description="The study room lights have not worked for a week.",
                           submitter_id=student.id, assigned_to_id=officer.id, category_id=category.id,
                           department_id=department.id)
        db.session.add(report)
        db.session.flush()
        db.session.add(InternalNote(grievance_id=report.id, author_id=officer.id,
                                    body="Staff-only case coordination"))
        db.session.commit()
        report_id = report.id
    client.post("/auth/login", data={"email": "student@example.edu", "password": "correct-horse-battery-12"})
    student_page = client.get(f"/reports/{report_id}")
    assert student_page.status_code == 200
    assert b"Staff-only case coordination" not in student_page.data
    client.post("/auth/logout")
    client.post("/auth/login", data={"email": "officer@example.edu", "password": "correct-horse-battery-12"})
    officer_page = client.get(f"/reports/{report_id}")
    assert officer_page.status_code == 200
    assert b"Staff-only case coordination" in officer_page.data


def test_invalid_status_transition_is_rejected_without_mutation(app):
    with app.app_context():
        actor = User(email="officer@example.edu", name="Campus Officer", role="officer")
        actor.set_password("correct-horse-battery-12")
        department = Department(name="Student Services")
        category = GrievanceCategory(name="Suggestions")
        db.session.add_all([actor, department, category])
        db.session.flush()
        report = Grievance(title="Resolved issue", description="This issue has already been resolved.",
                           status="resolved", category_id=category.id, department_id=department.id)
        db.session.add(report)
        db.session.flush()
        with pytest.raises(ValueError, match="not allowed"):
            update_status(report, "submitted", actor)
        assert report.status == "resolved"
        assert len(report.history) == 0


def test_password_authentication_rejects_wrong_password():
    user = User(email="student@example.edu", name="A Student")
    user.set_password("correct-horse-battery-12")
    assert not user.check_password("incorrect-password")
