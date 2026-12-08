"""SafeBuddy: scam-call safety for persons with intellectual disability."""
import os
import secrets
from pathlib import Path

from flask import Flask

from . import db, routes


def _secret_key(instance):
    """SECRET_KEY from the environment, or one generated once and kept out of git."""
    if os.environ.get("SECRET_KEY"):
        return os.environ["SECRET_KEY"]
    path = Path(instance) / "secret_key"
    if not path.exists():
        path.write_text(secrets.token_hex(32))
    return path.read_text().strip()


def create_app(config=None):
    app = Flask(__name__, instance_relative_config=True)
    Path(app.instance_path).mkdir(parents=True, exist_ok=True)
    app.config.update(
        DATABASE=str(Path(app.instance_path) / "safebuddy.db"),
        MAX_CONTENT_LENGTH=64 * 1024,
        SESSION_COOKIE_HTTPONLY=True,
        SESSION_COOKIE_SAMESITE="Lax",
        SESSION_COOKIE_SECURE=os.environ.get("SAFEBUDDY_HTTPS") == "1",
    )
    app.config.update(config or {})
    if not app.config.get("SECRET_KEY"):
        app.config["SECRET_KEY"] = _secret_key(app.instance_path)
    app.teardown_appcontext(db.close_db)
    app.config.setdefault("DEMO_ACCOUNTS", os.environ.get("SAFEBUDDY_DEMO", "1") == "1")
    with app.app_context():
        db.init_db()
        if app.config["DEMO_ACCOUNTS"]:
            # Pitch demo logins. Turn off with SAFEBUDDY_DEMO=0 before using real people's data.
            from .models import User
            User.ensure("username", "Demo user", "password", "pwid")
            User.ensure("admin", "Admin", "password", "admin")
    routes.register(app)
    return app
