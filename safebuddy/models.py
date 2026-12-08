"""Python classes for the five features, each backed by SQLite."""
import secrets
import sqlite3
from datetime import datetime, timedelta, timezone

from werkzeug.security import check_password_hash, generate_password_hash

from . import validation as v
from .db import get_db

CATEGORIES = ("call", "message", "link")
RELATIONS = ("family", "friend", "teacher", "carer", "minds")
REQUESTS = ("call_me", "check_with_me")
# What a supporter may see right now. Used in every supporter alert query,
# so pausing or removing consent takes effect at once.
ALLOWED = """l.supporter_id = ? AND l.paused = 0 AND u.sharing = 'on' AND
  CASE a.category WHEN 'call' THEN l.can_call WHEN 'message' THEN l.can_message ELSE l.can_link END = 1"""


def run(sql, *args):
    db = get_db()
    with db:  # commits, or rolls back on error
        return db.execute(sql, args)


def rows(sql, *args):
    return get_db().execute(sql, args).fetchall()


def one(sql, *args):
    return get_db().execute(sql, args).fetchone()


def like(q):
    q = (q or "")[:60].replace("\\", "\\\\").replace("%", "\\%").replace("_", "\\_")
    return f"%{q}%"


class User:
    """Profile and support level."""

    def __init__(self, row):
        self.id, self.username, self.display_name = row["id"], row["username"], row["display_name"]
        self.role, self.support_level, self.sharing = row["role"], row["support_level"], row["sharing"]
        self._hash = row["password_hash"]

    @classmethod
    def get(cls, user_id):
        row = one("SELECT * FROM users WHERE id = ?", user_id)
        return cls(row) if row else None

    @classmethod
    def login(cls, username, password):
        row = one("SELECT * FROM users WHERE username = ?", username or "")
        user = cls(row) if row else None
        return user if user and user.check(password) else None

    @classmethod
    def create(cls, form):
        values = (v.username(form.get("username")), v.text(form.get("display_name"), 40),
                  generate_password_hash(v.password(form.get("password"))),
                  v.choice(form.get("role"), ("pwid", "supporter")),
                  v.choice(form.get("support_level", "standard"), ("simple", "standard")))
        try:
            cur = run("""INSERT INTO users (username, display_name, password_hash, role, support_level)
                VALUES (?,?,?,?,?)""", *values)
        except sqlite3.IntegrityError:
            raise v.ValidationError("err_taken") from None
        return cls.get(cur.lastrowid)

    @classmethod
    def ensure(cls, username, display_name, password, role):
        """Add a fixed demo account if it is missing. Used for the pitch demo only."""
        if not one("SELECT id FROM users WHERE username = ?", username):
            run("INSERT INTO users (username, display_name, password_hash, role) VALUES (?,?,?,?)",
                username, display_name, generate_password_hash(password), role)

    def check(self, password):
        return check_password_hash(self._hash, password or "")

    def update(self, form):
        run("UPDATE users SET display_name = ?, support_level = ?, sharing = ? WHERE id = ?",
            v.text(form.get("display_name"), 40),
            v.choice(form.get("support_level", "standard"), ("simple", "standard")),
            v.choice(form.get("sharing", "on"), ("on", "paused", "off")), self.id)

    def delete(self):
        run("DELETE FROM users WHERE id = ?", self.id)


class SupporterLink:
    """Trusted supporters and consent. Owned by the PWID."""

    @staticmethod
    def for_pwid(pwid_id, q=""):
        return rows("""SELECT * FROM supporter_links WHERE pwid_id = ?
            AND label LIKE ? ESCAPE '\\' ORDER BY label""", pwid_id, like(q))

    @staticmethod
    def get(pwid_id, link_id):
        return one("SELECT * FROM supporter_links WHERE id = ? AND pwid_id = ?", link_id, pwid_id)

    @staticmethod
    def _values(form):
        return (v.text(form.get("label"), 40), v.choice(form.get("relation"), RELATIONS),
                *(1 if form.get("can_" + c) else 0 for c in CATEGORIES))

    @classmethod
    def create(cls, pwid_id, form):
        expires = (datetime.now(timezone.utc) + timedelta(days=7)).strftime("%Y-%m-%d %H:%M:%S")
        code = "".join(secrets.choice("ABCDEFGHJKMNPQRSTUVWXYZ23456789") for _ in range(10))
        run("""INSERT INTO supporter_links (label, relation, can_call, can_message, can_link,
            pwid_id, invite_code, invite_expires) VALUES (?,?,?,?,?,?,?,?)""",
            *cls._values(form), pwid_id, code, expires)

    @classmethod
    def update(cls, pwid_id, link_id, form):
        run("""UPDATE supporter_links SET label = ?, relation = ?, can_call = ?, can_message = ?, can_link = ?,
            paused = ? WHERE id = ? AND pwid_id = ?""",
            *cls._values(form), 1 if form.get("paused") else 0, link_id, pwid_id)

    @staticmethod
    def delete(pwid_id, link_id):
        run("DELETE FROM supporter_links WHERE id = ? AND pwid_id = ?", link_id, pwid_id)

    @staticmethod
    def find_invite(code):
        return one("""SELECT l.*, u.display_name AS pwid_name FROM supporter_links l
            JOIN users u ON u.id = l.pwid_id WHERE l.invite_code = ? AND l.supporter_id IS NULL
            AND l.invite_expires > datetime('now')""", (code or "").strip().upper())

    @staticmethod
    def answer_invite(code, supporter_id, accept):
        link = SupporterLink.find_invite(code)
        if not link:
            raise v.ValidationError("err_invite")
        if not accept:
            run("DELETE FROM supporter_links WHERE id = ?", link["id"])
            return
        try:
            run("""UPDATE supporter_links SET supporter_id = ?, invite_code = NULL, invite_expires = NULL
                WHERE id = ?""", supporter_id, link["id"])
        except sqlite3.IntegrityError:  # already linked to this person
            raise v.ValidationError("err_invite") from None

    @staticmethod
    def for_supporter(supporter_id):
        return rows("""SELECT l.*, u.display_name AS pwid_name, u.sharing FROM supporter_links l
            JOIN users u ON u.id = l.pwid_id WHERE l.supporter_id = ? ORDER BY u.display_name""", supporter_id)

    @staticmethod
    def leave(supporter_id, link_id):
        run("DELETE FROM supporter_links WHERE id = ? AND supporter_id = ?", link_id, supporter_id)


class Check:
    """Safety checks the PWID chose to save."""

    @staticmethod
    def create(pwid_id, data):
        kind = v.choice(data.get("kind"), ("number", "message", "link"))
        return run("INSERT INTO checks (pwid_id, kind, masked, risk) VALUES (?,?,?,?)", pwid_id, kind,
                   v.masked(kind, data.get("masked")),
                   v.choice(data.get("risk"), ("green", "amber", "red"))).lastrowid

    @staticmethod
    def search(pwid_id, q="", risk=""):
        return rows("""SELECT * FROM checks WHERE pwid_id = ?
            AND (note LIKE ? ESCAPE '\\' OR masked LIKE ? ESCAPE '\\')
            AND (? = '' OR risk = ?) ORDER BY id DESC""", pwid_id, like(q), like(q), risk, risk)

    @staticmethod
    def get(pwid_id, check_id):
        return one("SELECT * FROM checks WHERE id = ? AND pwid_id = ?", check_id, pwid_id)

    @staticmethod
    def update(pwid_id, check_id, form):
        run("UPDATE checks SET note = ? WHERE id = ? AND pwid_id = ?",
            v.text(form.get("note"), 200, required=False), check_id, pwid_id)

    @staticmethod
    def delete(pwid_id, check_id):
        run("DELETE FROM checks WHERE pwid_id = ? AND id = ?", pwid_id, check_id)

    @staticmethod
    def delete_all(pwid_id):
        run("DELETE FROM checks WHERE pwid_id = ?", pwid_id)


class Alert:
    """Help requests. Only a category is shared, never the content."""

    @staticmethod
    def create(user, data):
        if user.sharing != "on":
            raise v.ValidationError("err_sharing")
        category = v.choice(data.get("category"), CATEGORIES)
        request = v.choice(data.get("request", "call_me"), REQUESTS)
        wanted = data.get("supporters")
        if not isinstance(wanted, list) or not wanted or not all(type(i) is int for i in wanted):
            raise v.ValidationError("err_supporter")
        allowed = {r["id"] for r in SupporterLink.for_pwid(user.id)
                   if r["supporter_id"] and not r["paused"] and r["can_" + category]}
        if not set(wanted) <= allowed:
            raise v.ValidationError("err_supporter")
        db = get_db()
        with db:
            alert_id = db.execute("INSERT INTO alerts (pwid_id, category, request) VALUES (?,?,?)",
                                  (user.id, category, request)).lastrowid
            db.executemany("INSERT INTO alert_recipients (alert_id, link_id) VALUES (?,?)",
                           [(alert_id, i) for i in set(wanted)])
        return alert_id

    @staticmethod
    def for_pwid(pwid_id, status=""):
        return rows("""SELECT a.*, group_concat(l.label, ', ') AS who, max(r.seen) AS seen FROM alerts a
            LEFT JOIN alert_recipients r ON r.alert_id = a.id
            LEFT JOIN supporter_links l ON l.id = r.link_id
            WHERE a.pwid_id = ? AND (? = '' OR a.status = ?) GROUP BY a.id ORDER BY a.id DESC""",
                    pwid_id, status, status)

    @staticmethod
    def get(pwid_id, alert_id):
        return next((a for a in Alert.for_pwid(pwid_id) if a["id"] == alert_id), None)

    @staticmethod
    def update(pwid_id, alert_id, form):
        """While the alert is open, the PWID can change what they need or say they are OK."""
        if form.get("cancel"):
            run("""UPDATE alerts SET status = 'cancelled' WHERE id = ? AND pwid_id = ?
                AND status IN ('sent','helping')""", alert_id, pwid_id)
        else:
            run("""UPDATE alerts SET request = ? WHERE id = ? AND pwid_id = ?
                AND status IN ('sent','helping')""", v.choice(form.get("request"), REQUESTS), alert_id, pwid_id)

    @staticmethod
    def delete(pwid_id, alert_id):
        run("DELETE FROM alerts WHERE id = ? AND pwid_id = ?", alert_id, pwid_id)

    @staticmethod
    def for_supporter(supporter_id, q="", status=""):
        return rows(f"""SELECT a.*, u.display_name AS pwid_name, r.seen, r.link_id FROM alerts a
            JOIN alert_recipients r ON r.alert_id = a.id JOIN supporter_links l ON l.id = r.link_id
            JOIN users u ON u.id = a.pwid_id WHERE {ALLOWED}
            AND u.display_name LIKE ? ESCAPE '\\' AND (? = '' OR a.status = ?) ORDER BY a.id DESC""",
                    supporter_id, like(q), status, status)

    @staticmethod
    def get_for_supporter(supporter_id, alert_id):
        return next((a for a in Alert.for_supporter(supporter_id) if a["id"] == alert_id), None)

    @staticmethod
    def mark_seen(alert):
        run("UPDATE alert_recipients SET seen = 1 WHERE alert_id = ? AND link_id = ?", alert["id"], alert["link_id"])

    @staticmethod
    def set_status(alert, status):
        run("UPDATE alerts SET status = ? WHERE id = ? AND status IN ('sent','helping')",
            v.choice(status, ("helping", "resolved")), alert["id"])


class Lesson:
    """Practice lessons. A PWID only sees lessons by supporters they accepted."""

    @staticmethod
    def _values(form):
        return (v.text(form.get("title"), 60), v.text(form.get("scenario"), 300),
                v.choice(form.get("answer"), ("scam", "safe")), v.text(form.get("why"), 200))

    @classmethod
    def create(cls, author_id, form):
        run("INSERT INTO lessons (title, scenario, answer, why, author_id) VALUES (?,?,?,?,?)",
            *cls._values(form), author_id)

    @staticmethod
    def for_author(author_id, q=""):
        return rows("SELECT * FROM lessons WHERE author_id = ? AND title LIKE ? ESCAPE '\\' ORDER BY title",
                    author_id, like(q))

    @staticmethod
    def get(author_id, lesson_id):
        return one("SELECT * FROM lessons WHERE id = ? AND author_id = ?", lesson_id, author_id)

    @classmethod
    def update(cls, author_id, lesson_id, form):
        run("UPDATE lessons SET title = ?, scenario = ?, answer = ?, why = ? WHERE id = ? AND author_id = ?",
            *cls._values(form), lesson_id, author_id)

    @staticmethod
    def delete(author_id, lesson_id):
        run("DELETE FROM lessons WHERE id = ? AND author_id = ?", lesson_id, author_id)

    @staticmethod
    def for_pwid(pwid_id):
        return rows("""SELECT s.title, s.scenario, s.answer, s.why FROM lessons s
            JOIN supporter_links l ON l.supporter_id = s.author_id
            WHERE l.pwid_id = ? AND l.paused = 0 ORDER BY s.title""", pwid_id)
