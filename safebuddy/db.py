import sqlite3
from pathlib import Path

from flask import current_app, g


def get_db():
    if "db" not in g:
        g.db = sqlite3.connect(current_app.config["DATABASE"])
        g.db.row_factory = sqlite3.Row
        g.db.execute("PRAGMA foreign_keys = ON")
    return g.db


def close_db(_error=None):
    db = g.pop("db", None)
    if db is not None:
        db.close()


def init_db():
    db = get_db()
    db.executescript((Path(__file__).parent / "schema.sql").read_text(encoding="utf-8"))
    _allow_admin_role(db)


def _allow_admin_role(db):
    """Databases made before the admin role have an older CHECK on users.role. Rebuild that one table."""
    sql = db.execute("SELECT sql FROM sqlite_master WHERE type = 'table' AND name = 'users'").fetchone()[0]
    if "'admin'" in sql:
        return
    db.commit()
    db.execute("PRAGMA foreign_keys = OFF")
    try:
        with db:
            db.execute(sql.replace("CREATE TABLE users", "CREATE TABLE users_new", 1)
                       .replace("'pwid','supporter')", "'pwid','supporter','admin')", 1))
            db.execute("INSERT INTO users_new SELECT * FROM users")
            db.execute("DROP TABLE users")
            db.execute("ALTER TABLE users_new RENAME TO users")
    finally:
        db.execute("PRAGMA foreign_keys = ON")
