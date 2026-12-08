import csv
import hmac
import secrets
import time
from functools import wraps
from pathlib import Path

from flask import (abort, flash, g, jsonify, redirect, render_template, request, send_from_directory,
                   session, url_for)

from .db import get_db
from .i18n import LANGS, translate
from .models import CATEGORIES, RELATIONS, REQUESTS, Alert, Check, Lesson, SupporterLink, User
from .validation import ValidationError

RISKS = ("green", "amber", "red")
STATUSES = ("sent", "helping", "resolved", "cancelled")
_failed = {}  # key -> recent failed tries (per process, enough for a demo)


def lang():
    code = request.cookies.get("lang", "en")
    return code if code in LANGS else "en"


def t(key, **values):
    return translate(lang(), key, **values)


def summary(alert):
    """The only text a supporter sees about an alert."""
    return t("sum_" + alert["category"], name=alert["pwid_name"])


def csrf():
    return session.setdefault("csrf", secrets.token_hex(16))


def need(role):
    def wrap(view):
        @wraps(view)
        def inner(*args, **kwargs):
            if g.user is None:
                if request.path.startswith("/api/"):
                    return jsonify(error=t("err_login")), 401
                return redirect(url_for("login"))
            if g.user.role != role:
                abort(403)
            return view(*args, **kwargs)
        return inner
    return wrap


def picked(allowed, name):
    value = request.args.get(name, "")
    return value if value in allowed else ""


def or_404(row):
    if row is None:
        abort(404)
    return row


def attempt(action, done):
    """Run a write. On bad input, show the message and stay on the page."""
    try:
        action()
    except ValidationError as err:
        flash(t(str(err)), "error")
        return None
    flash(t("saved"), "ok")
    return redirect(done)


def blocked(key):
    """True after 5 failed tries in 5 minutes."""
    _failed[key] = [x for x in _failed.get(key, []) if x > time.time() - 300]
    return len(_failed[key]) >= 5


HOME_FOR = {"pwid": "home", "supporter": "portal", "admin": "admin"}


def sign_in(user):
    session.clear()
    session["uid"] = user.id
    return redirect(url_for(HOME_FOR[user.role]))


def scam_data():
    """Yearly Singapore scam figures for the website, from static/data/sg-scams.csv."""
    path = Path(__file__).parent / "static" / "data" / "sg-scams.csv"
    with path.open(encoding="utf-8", newline="") as f:
        rows = list(csv.DictReader(f))
    for r in rows:
        r["cases"] = int(r["scam_cases"]) if r["scam_cases"] else None
        r["losses"] = float(r["losses_sgd_million"])
    return rows


def bar_chart(rows, key, step):
    """Geometry for a simple single-series bar chart drawn as SVG in the template."""
    rows = [r for r in rows if r[key] is not None]
    top = max(r[key] for r in rows)
    top = (int(top // step) + 1) * step
    w, h, left, bottom, pad = 640, 280, 56, 32, 16
    band = (w - left - pad) / len(rows)
    bars = []
    for i, r in enumerate(rows):
        bh = (h - bottom - pad) * r[key] / top
        bars.append(dict(year=r["year"], value=r[key], x=left + i * band + band * 0.2, w=band * 0.6,
                         y=h - bottom - bh, h=bh, cx=left + i * band + band / 2))
    ticks = [dict(value=top * k / 4, y=h - bottom - (h - bottom - pad) * k / 4) for k in range(5)]
    peak = max(bars, key=lambda b: b["value"])
    return dict(bars=bars, ticks=ticks, w=w, h=h, left=left, base=h - bottom, label={peak["year"], bars[-1]["year"]})


def register(app):
    @app.before_request
    def load():
        g.user = User.get(session["uid"]) if "uid" in session else None
        if request.method == "POST":
            sent = request.headers.get("X-CSRF-Token") or request.form.get("csrf", "")
            if not session.get("csrf") or not hmac.compare_digest(sent.encode(), session["csrf"].encode()):
                abort(400)

    @app.after_request
    def headers(resp):
        if not request.path.startswith("/static/"):
            resp.headers["Cache-Control"] = "no-store"
        resp.headers["X-Content-Type-Options"] = "nosniff"
        resp.headers["Referrer-Policy"] = "same-origin"
        resp.headers["Content-Security-Policy"] = (
            "default-src 'self'; style-src 'self' 'unsafe-inline' https://fonts.googleapis.com; "
            "font-src https://fonts.gstatic.com; img-src 'self' data:; frame-ancestors 'self'; "
            "form-action 'self'; base-uri 'self'")
        return resp

    @app.context_processor
    def helpers():
        return dict(t=t, csrf=csrf, user=g.get("user"), lang=lang(), summary=summary, CATEGORIES=CATEGORIES,
                    RELATIONS=RELATIONS, REQUESTS=REQUESTS, RISKS=RISKS, STATUSES=STATUSES)

    # ---------- Public website ----------
    @app.get("/")
    def site():
        data = scam_data()
        money = lambda v: f"S${v / 1000:.1f}b" if v >= 1000 else f"S${v:.0f}m"
        return render_template("site.html", data=data, losses=bar_chart(data, "losses", 300),
                               cases=bar_chart(data, "cases", 15000), money=money, count=lambda v: f"{v:,.0f}")

    # ---------- App shell and JSON API ----------
    @app.get("/app")
    def home():
        # Signed-in people only. Supporters use the portal; the admin can pick the phone or website view.
        if g.user is None:
            return redirect(url_for("login"))
        if g.user.role == "supporter":
            return redirect(url_for("portal"))
        view = request.args.get("view") if g.user.role == "admin" else None
        return render_template("index.html", view=view if view in ("phone", "web", "auto") else "")

    @app.get("/admin")
    def admin():
        if g.user is None:
            return redirect(url_for("login"))
        if g.user.role != "admin":
            abort(403)
        # Totals only. The admin never sees anyone's checks, alerts or contacts.
        db = get_db()
        count = lambda sql: db.execute(sql).fetchone()[0]
        stats = dict(pwid=count("SELECT COUNT(*) FROM users WHERE role = 'pwid'"),
                     supporter=count("SELECT COUNT(*) FROM users WHERE role = 'supporter'"),
                     checks=count("SELECT COUNT(*) FROM checks"), alerts=count("SELECT COUNT(*) FROM alerts"))
        return render_template("admin.html", stats=stats)

    @app.get("/sw.js")
    def service_worker():
        return send_from_directory(app.static_folder, "sw.js")

    @app.get("/api/me")
    def api_me():
        if g.user is None or g.user.role != "pwid":
            return jsonify(csrf=csrf(), user=None, supporters=[], lessons=[],
                           admin=bool(g.user and g.user.role == "admin"))
        links = [dict(id=r["id"], label=r["label"], can=[c for c in CATEGORIES if r["can_" + c]])
                 for r in SupporterLink.for_pwid(g.user.id) if r["supporter_id"] and not r["paused"]]
        return jsonify(csrf=csrf(), supporters=links, lessons=[dict(r) for r in Lesson.for_pwid(g.user.id)],
                       user=dict(name=g.user.display_name, support_level=g.user.support_level,
                                 sharing=g.user.sharing))

    def api_create(action):
        data = request.get_json(silent=True)
        try:
            return jsonify(id=action(data if isinstance(data, dict) else {})), 201
        except ValidationError as err:
            return jsonify(error=t(str(err))), 400

    @app.post("/api/checks")
    @need("pwid")
    def api_check():
        return api_create(lambda d: Check.create(g.user.id, d))

    @app.post("/api/alerts")
    @need("pwid")
    def api_alert():
        return api_create(lambda d: Alert.create(g.user, d))

    @app.get("/api/alerts/<int:alert_id>")
    @need("pwid")
    def api_alert_status(alert_id):
        a = or_404(Alert.get(g.user.id, alert_id))
        return jsonify(status=a["status"], seen=bool(a["seen"]))

    @app.post("/api/alerts/<int:alert_id>/ok")
    @need("pwid")
    def api_alert_ok(alert_id):
        or_404(Alert.get(g.user.id, alert_id))
        Alert.update(g.user.id, alert_id, dict(cancel="1"))
        return jsonify(ok=True)

    # ---------- Accounts and profile ----------
    @app.route("/login", methods=["GET", "POST"])
    def login():
        if request.method == "POST":
            name = request.form.get("username", "").strip().lower()[:30]
            if blocked(name):
                flash(t("err_wait"), "error")
                return render_template("login.html"), 429
            user = User.login(name, request.form.get("password", ""))
            if user:
                _failed.pop(name, None)
                return sign_in(user)
            _failed[name].append(time.time())
            flash(t("err_signin"), "error")
        return render_template("login.html")

    @app.route("/register", methods=["GET", "POST"])
    def register_account():
        if request.method == "POST":
            try:
                return sign_in(User.create(request.form))
            except ValidationError as err:
                flash(t(str(err)), "error")
        return render_template("register.html")

    @app.post("/logout")
    def logout():
        session.clear()
        return redirect(url_for("site"))

    @app.route("/profile", methods=["GET", "POST"])
    def profile():
        if g.user is None:
            return redirect(url_for("login"))
        if request.method == "POST":
            done = attempt(lambda: g.user.update(request.form), url_for("profile"))
            if done:
                return done
        return render_template("profile.html")

    @app.post("/profile/delete")
    def profile_delete():
        if g.user is None:
            return redirect(url_for("login"))
        if not g.user.check(request.form.get("password", "")):
            flash(t("err_signin"), "error")
            return redirect(url_for("profile"))
        g.user.delete()
        session.clear()
        return redirect(url_for("site"))

    # ---------- PWID: checks ----------
    @app.get("/checks")
    @need("pwid")
    def checks():
        return render_template("checks.html", items=Check.search(
            g.user.id, request.args.get("q", ""), picked(RISKS, "risk")))

    @app.route("/checks/<int:item_id>", methods=["GET", "POST"])
    @need("pwid")
    def check_edit(item_id):
        item = or_404(Check.get(g.user.id, item_id))
        if request.method == "POST":
            done = attempt(lambda: Check.update(g.user.id, item_id, request.form), url_for("checks"))
            if done:
                return done
        return render_template("check_edit.html", item=item)

    @app.post("/checks/<int:item_id>/delete")
    @need("pwid")
    def check_delete(item_id):
        Check.delete(g.user.id, item_id)
        return redirect(url_for("checks"))

    @app.post("/checks/delete-all")
    @need("pwid")
    def check_delete_all():
        Check.delete_all(g.user.id)
        return redirect(url_for("checks"))

    # ---------- PWID: supporters and consent ----------
    @app.get("/supporters")
    @need("pwid")
    def supporters():
        return render_template("supporters.html", items=SupporterLink.for_pwid(g.user.id, request.args.get("q", "")))

    @app.route("/supporters/new", methods=["GET", "POST"])
    @need("pwid")
    def supporter_new():
        if request.method == "POST":
            done = attempt(lambda: SupporterLink.create(g.user.id, request.form), url_for("supporters"))
            if done:
                return done
        return render_template("supporter_edit.html", item=None)

    @app.route("/supporters/<int:item_id>", methods=["GET", "POST"])
    @need("pwid")
    def supporter_edit(item_id):
        item = or_404(SupporterLink.get(g.user.id, item_id))
        if request.method == "POST":
            done = attempt(lambda: SupporterLink.update(g.user.id, item_id, request.form), url_for("supporters"))
            if done:
                return done
        return render_template("supporter_edit.html", item=item)

    @app.post("/supporters/<int:item_id>/delete")
    @need("pwid")
    def supporter_delete(item_id):
        SupporterLink.delete(g.user.id, item_id)
        return redirect(url_for("supporters"))

    # ---------- PWID: help requests ----------
    @app.get("/alerts")
    @need("pwid")
    def alerts():
        return render_template("alerts.html", items=Alert.for_pwid(g.user.id, picked(STATUSES, "status")))

    @app.post("/alerts/<int:item_id>")
    @need("pwid")
    def alert_update(item_id):
        or_404(Alert.get(g.user.id, item_id))
        done = attempt(lambda: Alert.update(g.user.id, item_id, request.form), url_for("alerts"))
        return done or redirect(url_for("alerts"))

    @app.post("/alerts/<int:item_id>/delete")
    @need("pwid")
    def alert_delete(item_id):
        Alert.delete(g.user.id, item_id)
        return redirect(url_for("alerts"))

    # ---------- Supporter portal ----------
    @app.get("/portal")
    @need("supporter")
    def portal():
        return render_template("portal.html", people=SupporterLink.for_supporter(g.user.id),
                               items=Alert.for_supporter(g.user.id, request.args.get("q", ""),
                                                         picked(STATUSES, "status")))

    @app.get("/portal/updates")
    @need("supporter")
    def portal_updates():
        return jsonify([[a["id"], a["status"], a["request"]] for a in Alert.for_supporter(g.user.id)])

    @app.route("/portal/alerts/<int:item_id>", methods=["GET", "POST"])
    @need("supporter")
    def portal_alert(item_id):
        item = or_404(Alert.get_for_supporter(g.user.id, item_id))
        if request.method == "POST":
            done = attempt(lambda: Alert.set_status(item, request.form.get("status")), url_for("portal"))
            return done or redirect(url_for("portal"))
        Alert.mark_seen(item)
        return render_template("portal_alert.html", item=item)

    @app.route("/portal/invite", methods=["GET", "POST"])
    @need("supporter")
    def portal_invite():
        link, key = None, f"invite:{g.user.id}"
        if request.method == "POST":
            code, answer = request.form.get("code", ""), request.form.get("answer")
            if blocked(key):
                flash(t("err_wait"), "error")
                return render_template("portal_invite.html", link=None), 429
            link = SupporterLink.find_invite(code)
            if not link:
                _failed[key].append(time.time())
                flash(t("err_invite"), "error")
            elif answer in ("accept", "decline"):
                done = attempt(lambda: SupporterLink.answer_invite(code, g.user.id, answer == "accept"),
                               url_for("portal"))
                if done:
                    return done
                link = None
        return render_template("portal_invite.html", link=link)

    @app.post("/portal/people/<int:item_id>/leave")
    @need("supporter")
    def portal_leave(item_id):
        SupporterLink.leave(g.user.id, item_id)
        return redirect(url_for("portal"))

    @app.get("/portal/lessons")
    @need("supporter")
    def lessons():
        return render_template("lessons.html", items=Lesson.for_author(g.user.id, request.args.get("q", "")))

    @app.route("/portal/lessons/new", methods=["GET", "POST"])
    @need("supporter")
    def lesson_new():
        if request.method == "POST":
            done = attempt(lambda: Lesson.create(g.user.id, request.form), url_for("lessons"))
            if done:
                return done
        return render_template("lesson_edit.html", item=None)

    @app.route("/portal/lessons/<int:item_id>", methods=["GET", "POST"])
    @need("supporter")
    def lesson_edit(item_id):
        item = or_404(Lesson.get(g.user.id, item_id))
        if request.method == "POST":
            done = attempt(lambda: Lesson.update(g.user.id, item_id, request.form), url_for("lessons"))
            if done:
                return done
        return render_template("lesson_edit.html", item=item)

    @app.post("/portal/lessons/<int:item_id>/delete")
    @need("supporter")
    def lesson_delete(item_id):
        Lesson.delete(g.user.id, item_id)
        return redirect(url_for("lessons"))

    # ---------- Demo data (fictional, for local demos only) ----------
    @app.cli.command("seed-demo")
    def seed_demo():
        """Add fictional accounts: alex (PWID) and sam (supporter)."""
        pw = "demo-only-pass"
        try:
            alex = User.create(dict(username="alex", display_name="Alex", password=pw, role="pwid"))
            sam = User.create(dict(username="sam", display_name="Sam", password=pw, role="supporter"))
        except ValidationError:
            print("Demo accounts already exist.")
            return
        SupporterLink.create(alex.id, dict(label="Sam", relation="family", can_call="1", can_link="1"))
        code = SupporterLink.for_pwid(alex.id)[0]["invite_code"]
        SupporterLink.answer_invite(code, sam.id, True)
        Lesson.create(sam.id, dict(title="Parcel message", answer="scam", why="Do not tap the link. Ask a safe person.",
                                   scenario="A text says your parcel is stuck. It asks you to tap a link and pay."))
        print("Added alex and sam. Password for both:", pw)
