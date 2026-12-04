from pathlib import Path

import click
from flask import Flask, render_template
from sqlalchemy.engine import make_url
from sqlalchemy.exc import SQLAlchemyError

from app.extensions import csrf, db, limiter, login_manager, migrate


def create_app(test_config=None):
    app = Flask(__name__, instance_relative_config=True)
    app.config.from_object("config.Config")
    if test_config:
        app.config.update(test_config)

    database_url = app.config.get("SQLALCHEMY_DATABASE_URI", "")
    if not database_url:
        raise RuntimeError("SQLALCHEMY_DATABASE_URI must be configured.")
    try:
        make_url(database_url)
    except Exception as exc:
        raise RuntimeError("SQLALCHEMY_DATABASE_URI is invalid.") from exc
    if not app.config.get("SECRET_KEY"):
        raise RuntimeError("SECRET_KEY is required; set a random secret in your .env file.")

    Path(app.instance_path).mkdir(parents=True, exist_ok=True)
    Path(app.config["UPLOAD_FOLDER"]).mkdir(parents=True, exist_ok=True)
    db.init_app(app)
    migrate.init_app(app, db)
    login_manager.init_app(app)
    csrf.init_app(app)
    limiter.init_app(app)

    from app import models
    from app.admin.routes import admin_bp
    from app.auth.routes import auth_bp
    from app.grievances.routes import grievances_bp
    from app.main.routes import main_bp
    app.register_blueprint(main_bp)
    app.register_blueprint(auth_bp, url_prefix="/auth")
    app.register_blueprint(grievances_bp, url_prefix="/reports")
    app.register_blueprint(admin_bp, url_prefix="/manage")

    @login_manager.user_loader
    def load_user(user_id):
        return db.session.get(models.User, int(user_id))

    @app.errorhandler(413)
    def file_too_large(_):
        return render_template("errors/413.html"), 413

    @app.errorhandler(403)
    def forbidden(_):
        return render_template("errors/403.html"), 403

    @app.errorhandler(404)
    def not_found(_):
        return render_template("errors/404.html"), 404

    @app.errorhandler(500)
    def internal_error(_):
        db.session.rollback()
        return render_template("errors/500.html"), 500

    @app.cli.command("check-db")
    def check_db():
        """Verify that the configured database is reachable."""
        try:
            db.session.execute(db.text("SELECT 1"))
            click.echo("Database connection is healthy.")
        except SQLAlchemyError as exc:
            db.session.rollback()
            raise click.ClickException(f"Could not connect to the database: {exc}") from exc

    @app.cli.command("seed")
    def seed_data():
        """Insert the standard campus departments and report categories."""
        from app.models import Department, GrievanceCategory
        departments = ["Academic Affairs", "Campus Facilities", "Student Services", "Residential Life"]
        categories = [
            ("Faculty and Teaching", False), ("Canteen and Food", False),
            ("Hostel and Accommodation", False), ("Infrastructure and Facilities", False),
            ("Examinations and Academics", False), ("Administration", False),
            ("Harassment and Misconduct", True), ("Fees and Scholarships", False),
            ("Student Services", False), ("Suggestions", False),
        ]
        for name in departments:
            db.session.query(Department).filter_by(name=name).one_or_none() or db.session.add(Department(name=name))
        for name, sensitive in categories:
            db.session.query(GrievanceCategory).filter_by(name=name).one_or_none() or db.session.add(
                GrievanceCategory(name=name, sensitive=sensitive))
        db.session.commit()
        click.echo("Default departments and categories are ready.")

    @app.cli.command("create-admin")
    @click.option("--email", prompt=True)
    @click.option("--name", prompt="Administrator name", default="Administrator")
    def create_admin(email, name):
        """Create an administrator account with a securely prompted password."""
        from getpass import getpass
        from app.models import User
        normalized = email.strip().lower()
        if User.query.filter_by(email=normalized).first():
            raise click.ClickException("An account with that email already exists.")
        password = getpass("Administrator password (minimum 12 characters): ")
        confirmation = getpass("Confirm password: ")
        if len(password) < 12 or password != confirmation:
            raise click.ClickException("Passwords must match and contain at least 12 characters.")
        administrator = User(email=normalized, name=name.strip(), role="admin")
        administrator.set_password(password)
        db.session.add(administrator)
        db.session.commit()
        click.echo("Administrator account created.")

    return app
