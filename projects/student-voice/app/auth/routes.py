from flask import Blueprint, flash, redirect, render_template, request, url_for
from flask_login import current_user, login_required, login_user, logout_user
from sqlalchemy.exc import IntegrityError
from urllib.parse import urlsplit

from app.extensions import db, limiter
from app.forms import LoginForm, ProfileForm, RegisterForm
from app.models import User

auth_bp = Blueprint("auth", __name__)


@auth_bp.route("/register", methods=["GET", "POST"])
@limiter.limit("5 per hour")
def register():
    if current_user.is_authenticated:
        return redirect(url_for("main.dashboard"))
    form = RegisterForm()
    if form.validate_on_submit():
        user = User(email=form.email.data.strip().lower(), name=form.name.data.strip(), role="student")
        user.set_password(form.password.data)
        db.session.add(user)
        try:
            db.session.commit()
        except IntegrityError:
            db.session.rollback()
            flash("We could not create an account with those details.", "danger")
        else:
            flash("Your account is ready. Please sign in.", "success")
            return redirect(url_for("auth.login"))
    return render_template("auth/register.html", form=form)


@auth_bp.route("/login", methods=["GET", "POST"])
@limiter.limit("10 per 15 minutes")
def login():
    if current_user.is_authenticated:
        return redirect(url_for("main.dashboard"))
    form = LoginForm()
    if form.validate_on_submit():
        user = User.query.filter_by(email=form.email.data.strip().lower()).first()
        if user is None or not user.active or not user.check_password(form.password.data):
            flash("The email or password was not recognized.", "danger")
        else:
            login_user(user, remember=form.remember.data, fresh=True)
            next_page = request.args.get("next", "")
            parsed_next = urlsplit(next_page)
            if (next_page.startswith("/") and not next_page.startswith("//") and
                    not parsed_next.scheme and not parsed_next.netloc and "\\" not in next_page):
                return redirect(next_page)
            return redirect(url_for("main.dashboard"))
    return render_template("auth/login.html", form=form)


@auth_bp.route("/logout", methods=["POST"])
def logout():
    if current_user.is_authenticated:
        logout_user()
    return redirect(url_for("main.index"))


@auth_bp.route("/profile", methods=["GET", "POST"])
@login_required
def profile():
    form = ProfileForm(obj=current_user)
    if form.validate_on_submit():
        if form.new_password.data and (
            not form.current_password.data or not current_user.check_password(form.current_password.data)
        ):
            flash("Enter your current password to change it.", "danger")
        else:
            current_user.name = form.name.data.strip()
            if form.new_password.data:
                current_user.set_password(form.new_password.data)
            db.session.commit()
            flash("Your profile was updated.", "success")
            return redirect(url_for("auth.profile"))
    return render_template("auth/profile.html", form=form)
