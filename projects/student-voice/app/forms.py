from flask_wtf import FlaskForm
from flask_wtf.file import FileField, FileAllowed, FileSize
from wtforms import BooleanField, PasswordField, SelectField, StringField, SubmitField, TextAreaField
from wtforms.validators import DataRequired, Email, EqualTo, Length, Optional


class RegisterForm(FlaskForm):
    name = StringField("Full name", validators=[DataRequired(), Length(min=2, max=120)])
    email = StringField("College email", validators=[DataRequired(), Email(), Length(max=254)])
    password = PasswordField("Password", validators=[DataRequired(), Length(min=12, max=128)])
    confirm_password = PasswordField("Confirm password", validators=[DataRequired(), EqualTo("password")])
    submit = SubmitField("Create account")


class LoginForm(FlaskForm):
    email = StringField("Email", validators=[DataRequired(), Email()])
    password = PasswordField("Password", validators=[DataRequired()])
    remember = BooleanField("Keep me signed in")
    submit = SubmitField("Sign in")


class ProfileForm(FlaskForm):
    name = StringField("Full name", validators=[DataRequired(), Length(min=2, max=120)])
    current_password = PasswordField("Current password", validators=[Optional()])
    new_password = PasswordField("New password", validators=[Optional(), Length(min=12, max=128)])
    confirm_password = PasswordField("Confirm new password", validators=[EqualTo("new_password")])
    submit = SubmitField("Save profile")


class GrievanceForm(FlaskForm):
    title = StringField("Report title", validators=[DataRequired(), Length(min=5, max=160)])
    description = TextAreaField("What happened?", validators=[DataRequired(), Length(min=20, max=10000)])
    category_id = SelectField("Category", coerce=int, validators=[DataRequired()])
    department_id = SelectField("Department", coerce=int, validators=[DataRequired()])
    priority = SelectField("Priority", choices=[("normal", "Normal"), ("high", "High"), ("urgent", "Urgent")])
    location = StringField("Location (optional)", validators=[Optional(), Length(max=160)])
    anonymous = BooleanField("Submit anonymously")
    evidence = FileField("Evidence (optional)", validators=[
        Optional(), FileAllowed(["png", "jpg", "jpeg", "gif", "webp", "pdf"], "Images and PDF files only."),
        FileSize(max_size=10 * 1024 * 1024),
    ])
    submit = SubmitField("Submit report")


class CommentForm(FlaskForm):
    body = TextAreaField("Your update", validators=[DataRequired(), Length(min=1, max=5000)])
    submit = SubmitField("Add update")


class TrackingForm(FlaskForm):
    ticket = StringField("Ticket number", validators=[DataRequired(), Length(max=24)])
    tracking_code = PasswordField("Private tracking code", validators=[DataRequired(), Length(max=128)])
    body = TextAreaField("Reply (optional)", validators=[Optional(), Length(max=5000)])
    submit = SubmitField("Track report")


class StatusForm(FlaskForm):
    status = SelectField("New status", choices=[
        ("under_review", "Under review"), ("assigned", "Assigned"), ("in_progress", "In progress"),
        ("awaiting_information", "Awaiting information"), ("resolved", "Resolved"), ("closed", "Closed"),
    ])
    reason = StringField("Reason (optional)", validators=[Optional(), Length(max=500)])
    resolution_summary = TextAreaField("Resolution summary", validators=[Optional(), Length(max=5000)])
    submit = SubmitField("Update report")


class NoteForm(FlaskForm):
    body = TextAreaField("Internal note", validators=[DataRequired(), Length(min=1, max=5000)])
    submit = SubmitField("Save internal note")


class EscalationForm(FlaskForm):
    reason = StringField("Reason for escalation", validators=[DataRequired(), Length(min=5, max=500)])
    submit = SubmitField("Escalate")
