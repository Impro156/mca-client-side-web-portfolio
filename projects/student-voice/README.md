# Student Voice

Student Voice is a modular, server-rendered Flask application for college grievances and campus feedback. It uses SQLAlchemy, Flask-Migrate, Flask-Login, WTForms/CSRF, and a responsive Bootstrap-based interface. By default, it stores data in a local SQLite file, so no database server needs to be installed. Anonymous reports are stored without the submitter account ID and can be followed using a one-time ticket/code pair.

## Included workflows

- Student signup and sign-in, profile/password updates; public administrator signup is not available.
- Identified and anonymous report submission, category/departments, restricted-category tagging, safe private attachment downloads, and paginated report search.
- Anonymous ticket tracking with a cryptographically random code; only a SHA-256 hash is stored. The report is rendered after the tracking POST so the secret is not placed in a URL.
- Staff-only assignment, internal notes, status transitions/history, escalation records, notifications for identified submissions, and audit entries.
- Role-gated staff/management dashboard, user-role management, department/category/escalation-level setup, and administrative audit log.
- Database schema managed using Flask-Migrate. The default SQLite database is stored at `instance/student_voice.db`; the app does not create tables automatically at startup.

The application-level anonymity controls do not protect against database administrators, infrastructure/network metadata, or identifying details in a report. The UI explains these limits. Sensitive category access is restricted to assigned officers, moderators with the matching department, and administrators; configure administrator access according to institutional policy.

## Requirements

- Python 3.11 or newer
- PowerShell on Windows

## Windows PowerShell setup

Run from the project folder:

```powershell
py -3 --version
py -3 -m venv .venv
.\.venv\Scripts\Activate.ps1
python -m pip install --upgrade pip
pip install -r requirements.txt
```

If PowerShell blocks activation for this terminal, use `.\.venv\Scripts\python.exe` in place of `python`; do not change machine-wide execution policy just for this project.

Create the environment file and replace `SECRET_KEY` with a random secret:

```powershell
Copy-Item .env.example .env
python -c "import secrets; print(secrets.token_hex(32))"
notepad .env
```

Copy the generated value into `SECRET_KEY`. The default `DATABASE_URL=sqlite:///student_voice.db` stores the database in `instance/student_voice.db`. No database application, server, or database password is needed. Keep `.env` out of version control.

Apply the schema, seed the selectable departments and categories, create the first administrator through a secure password prompt, check the database, and start the development server:

```powershell
python -m flask --app wsgi:app db upgrade
python -m flask --app wsgi:app seed
python -m flask --app wsgi:app create-admin
python -m flask --app wsgi:app check-db
python -m flask --app wsgi:app run --debug
```

Open `http://127.0.0.1:5000`. For future schema changes, run `python -m flask --app wsgi:app db migrate -m "describe the change"`; inspect the generated migration before applying it with `python -m flask --app wsgi:app db upgrade`. To back up the local database, stop the app and copy `instance/student_voice.db` to a safe location.
## Tests

The test suite uses a separate in-memory SQLite database and does not need a database server:

```powershell
pytest -q
```

## Database operations

Check the configured database connection:

```powershell
python -m flask --app wsgi:app check-db
```

## Project structure

```text
app/
  admin/              Management and configuration routes
  auth/               Login, registration, and logout
  grievances/         Reporting, tracking, workflow, and attachments
  main/               Landing pages and dashboards
  models.py           SQLAlchemy schema
  services.py         Workflow, audit, tracking, upload services
  templates/          Shared layout and role-specific pages
  static/             Responsive styling and small JS enhancements
migrations/           Flask-Migrate/Alembic environment and initial revision
tests/                Pytest configuration and tests
config.py             Environment-based database configuration
wsgi.py               Flask application entry point
```

## Production notes and limitations

- Use HTTPS, `SESSION_COOKIE_SECURE=true`, a strong secret, and a production WSGI server.
- Configure a shared rate-limit store (such as Redis) for multiple production processes; the default in-memory limiter is intended for development.
- Keep evidence in private, access-controlled storage with backups and retention controls. Do not expose the upload directory through a static web server.
- Mail delivery is not configured; in-app notifications are implemented.
- Anonymous reports can be followed and securely discussed through their tracking code; anonymous replies do not carry an account ID, and staff notifications contain no reply text.
- SLA deadlines are set at report creation using the current 72-hour default. Admins can define escalation levels/SLA values; changing those rules does not currently schedule automatic escalation jobs.
- Review generated migrations before applying them.
- The platform is a starting implementation, not legal, emergency, or institutional policy advice. Have campus privacy/security staff review retention, access policy, and incident response before production use.
