import os
import re
import tempfile
import unittest

from safebuddy import create_app, routes
from safebuddy.i18n import LANGS, TEXT

PW = "test-only-pass"


class AppTest(unittest.TestCase):
    def setUp(self):
        self.dir = tempfile.TemporaryDirectory()
        self.app = create_app(dict(TESTING=True, SECRET_KEY="test", DATABASE=os.path.join(self.dir.name, "t.db")))
        routes._failed.clear()
        self.alex, self.sam = self.account("alex", "pwid"), self.account("sam", "supporter")

    def tearDown(self):
        self.dir.cleanup()

    def account(self, name, role):
        c = self.app.test_client()
        self.post(c, "/register", username=name, display_name=name.title(), password=PW, role=role, support_level="standard")
        return c

    def token(self, c):
        return c.get("/api/me").json["csrf"]

    def post(self, c, url, **form):
        return c.post(url, data=dict(form, csrf=self.token(c)))

    def api(self, c, url, data):
        return c.post(url, json=data, headers={"X-CSRF-Token": self.token(c)})

    def html(self, c, url):
        return c.get(url).get_data(as_text=True)

    def link(self, supporter=None, **cats):
        """Alex invites, the supporter accepts. Returns the link id."""
        self.post(self.alex, "/supporters/new", label="Sam", relation="family", **(cats or {"can_call": "1"}))
        code = re.search(r'class="code">(\w+)<', self.html(self.alex, "/supporters")).group(1)
        self.post(supporter or self.sam, "/portal/invite", code=code, answer="accept")
        return self.alex.get("/api/me").json["supporters"][-1]["id"]

    def alert(self, link_id, category="call"):
        return self.api(self.alex, "/api/alerts", dict(category=category, request="call_me", supporters=[link_id]))

    # ----- security -----
    def test_csrf_needed(self):
        self.assertEqual(self.alex.post("/api/checks", json={}).status_code, 400)
        self.assertEqual(self.alex.post("/supporters/new", data={"label": "x"}).status_code, 400)

    def test_signed_out_and_wrong_role(self):
        anon = self.app.test_client()
        for url in ("/checks", "/supporters", "/alerts", "/profile", "/portal", "/portal/lessons"):
            self.assertEqual(anon.get(url).status_code, 302, url)
        self.assertEqual(self.sam.get("/checks").status_code, 403)
        self.assertEqual(self.alex.get("/portal").status_code, 403)
        self.assertEqual(self.api(anon, "/api/checks", {}).status_code, 401)

    def test_login_limit(self):
        c = self.app.test_client()
        codes = [self.post(c, "/login", username="alex", password="wrong").status_code for _ in range(6)]
        self.assertEqual(codes[-1], 429)

    def test_shell_holds_no_personal_data(self):
        self.assertNotIn("Alex", self.html(self.alex, "/app"))

    def test_website_is_public_and_app_needs_sign_in(self):
        anon = self.app.test_client()
        page = self.html(anon, "/")
        self.assertIn("51,501", page)
        self.assertIn("minds.org.sg", page)
        self.assertEqual(anon.get("/app").status_code, 302)
        self.assertIn("/login", anon.get("/app").headers["Location"])
        with anon.get("/static/data/sg-scams.csv") as r:
            self.assertEqual(r.status_code, 200)
        self.assertEqual(self.sam.get("/app").headers["Location"], "/portal")

    def test_demo_and_admin_accounts(self):
        user, admin = self.app.test_client(), self.app.test_client()
        self.assertEqual(self.post(user, "/login", username="username", password="password").headers["Location"], "/app")
        self.assertEqual(user.get("/app").status_code, 200)
        self.assertEqual(self.post(admin, "/login", username="admin", password="password").headers["Location"], "/admin")
        page = self.html(admin, "/admin")
        self.assertIn("view=phone", page)
        self.assertIn("view=web", page)
        self.assertNotIn("Alex", page)  # totals only
        self.assertIn('data-force="web"', self.html(admin, "/app?view=web"))
        self.assertIn('data-force=""', self.html(user, "/app?view=web"))  # only the admin can force a view
        self.assertTrue(admin.get("/api/me").json["admin"])
        self.assertEqual(admin.get("/checks").status_code, 403)
        self.assertEqual(user.get("/admin").status_code, 403)
        self.assertEqual(self.post(self.app.test_client(), "/register", username="x1", display_name="X", password=PW,
                                   role="admin").status_code, 200)  # admin cannot be chosen at sign-up
        with self.app.app_context():
            from safebuddy.models import one
            self.assertIsNone(one("SELECT id FROM users WHERE username = 'x1'"))

    def test_demo_accounts_can_be_turned_off(self):
        app = create_app(dict(TESTING=True, SECRET_KEY="t", DEMO_ACCOUNTS=False, DATABASE=os.path.join(self.dir.name, "off.db")))
        c = app.test_client()
        tok = c.get("/api/me").json["csrf"]
        self.assertEqual(c.post("/login", data=dict(username="admin", password="password", csrf=tok)).status_code, 200)

    def test_old_database_gets_admin_role(self):
        import sqlite3
        path = os.path.join(self.dir.name, "old.db")
        con = sqlite3.connect(path)
        from pathlib import Path
        con.executescript((Path(routes.__file__).parent / "schema.sql").read_text(encoding="utf-8")
                          .replace("'pwid','supporter','admin'", "'pwid','supporter'"))
        con.execute("INSERT INTO users (username, display_name, password_hash, role) VALUES ('old', 'Old', 'x', 'pwid')")
        con.commit(); con.close()
        create_app(dict(TESTING=True, SECRET_KEY="t", DATABASE=path))
        con = sqlite3.connect(path)
        names = {r[0] for r in con.execute("SELECT username FROM users")}
        con.close()
        self.assertEqual(names, {"old", "username", "admin"})

    def test_other_users_records_are_out_of_reach(self):
        bob = self.account("bob", "pwid")
        self.api(self.alex, "/api/checks", dict(kind="number", masked="••••34", risk="amber"))
        link = self.link()
        alert = self.alert(link).json["id"]
        self.assertEqual(bob.get("/checks/1").status_code, 404)
        self.assertEqual(bob.get(f"/supporters/{link}").status_code, 404)
        self.assertEqual(bob.get(f"/api/alerts/{alert}").status_code, 404)
        for url in ("/checks/1/delete", f"/supporters/{link}/delete", f"/alerts/{alert}/delete"):
            self.post(bob, url)
        self.assertIn("••••34", self.html(self.alex, "/checks"))
        self.assertEqual(self.alex.get(f"/api/alerts/{alert}").status_code, 200)
        self.assertEqual(self.alex.get(f"/supporters/{link}").status_code, 200)
        self.assertEqual(self.api(bob, "/api/alerts", dict(category="call", supporters=[link])).status_code, 400)

    # ----- A: checks -----
    def test_checks_crud_search(self):
        for masked, risk in (("••••34", "amber"), ("••••99", "red")):
            self.assertEqual(self.api(self.alex, "/api/checks", dict(kind="number", masked=masked, risk=risk)).status_code, 201)
        self.assertNotIn("••••34", self.html(self.alex, "/checks?risk=red"))
        self.post(self.alex, "/checks/1", note="Asked Mum")
        self.assertIn("Asked Mum", self.html(self.alex, "/checks?q=mum"))
        self.post(self.alex, "/checks/1", note="OTP 123456")
        self.assertNotIn("123456", self.html(self.alex, "/checks"))
        self.post(self.alex, "/checks/1/delete")
        self.assertNotIn("••••34", self.html(self.alex, "/checks"))
        self.post(self.alex, "/checks/delete-all")
        self.assertNotIn("••••99", self.html(self.alex, "/checks"))

    def test_full_content_is_refused(self):
        for kind, masked in (("number", "+6591234567"), ("number", "91234567"), ("message", "Dear customer"),
                             ("link", "https://a.com/private?x=1"), ("link", "a.com/x"), ("nope", "x"), ("number", None)):
            self.assertEqual(self.api(self.alex, "/api/checks", dict(kind=kind, masked=masked, risk="red")).status_code, 400, masked)
        self.assertEqual(self.api(self.alex, "/api/checks", [1]).status_code, 400)
        self.assertEqual(self.api(self.alex, "/api/checks", dict(kind=["number"], masked="••••12", risk="red")).status_code, 400)

    # ----- B and C: consent and alerts -----
    def test_alert_flow(self):
        link = self.link()
        alert = self.alert(link).json["id"]
        self.assertIn("Alex paused on a call", self.html(self.sam, "/portal"))
        self.assertFalse(self.alex.get(f"/api/alerts/{alert}").json["seen"])
        self.sam.get(f"/portal/alerts/{alert}")
        self.assertTrue(self.alex.get(f"/api/alerts/{alert}").json["seen"])
        self.post(self.sam, f"/portal/alerts/{alert}", status="helping")
        self.post(self.alex, f"/alerts/{alert}", request="check_with_me")
        self.assertIn("check this with me", self.html(self.sam, f"/portal/alerts/{alert}"))
        self.post(self.sam, f"/portal/alerts/{alert}", status="resolved")
        self.assertEqual(self.alex.get(f"/api/alerts/{alert}").json["status"], "resolved")
        self.post(self.alex, f"/alerts/{alert}", cancel="1")
        self.assertEqual(self.alex.get(f"/api/alerts/{alert}").json["status"], "resolved")
        self.post(self.alex, f"/alerts/{alert}/delete")
        self.assertEqual(self.sam.get(f"/portal/alerts/{alert}").status_code, 404)

    def test_i_am_ok_tells_the_supporter(self):
        alert = self.alert(self.link()).json["id"]
        self.assertEqual(self.api(self.account("bob", "pwid"), f"/api/alerts/{alert}/ok", {}).status_code, 404)
        self.assertEqual(self.api(self.alex, f"/api/alerts/{alert}/ok", {}).status_code, 200)
        self.assertIn("This alert is closed", self.html(self.sam, f"/portal/alerts/{alert}"))

    def test_category_consent(self):
        link = self.link(can_link="1")
        self.assertEqual(self.alert(link, "call").status_code, 400)
        self.assertEqual(self.alert(link, "link").status_code, 201)

    def test_pause_and_revoke_take_effect_at_once(self):
        link = self.link()
        alert = self.alert(link).json["id"]

        def visible():
            return self.sam.get(f"/portal/alerts/{alert}").status_code == 200
        self.assertTrue(visible())
        for sharing in ("paused", "off"):
            self.post(self.alex, "/profile", display_name="Alex", support_level="standard", sharing=sharing)
            self.assertFalse(visible())
            self.assertEqual(self.alert(link).status_code, 400)
        self.post(self.alex, "/profile", display_name="Alex", support_level="simple", sharing="on")
        self.assertTrue(visible())
        self.post(self.alex, f"/supporters/{link}", label="Sam", relation="family", can_call="1", paused="1")
        self.assertFalse(visible())
        self.assertEqual(self.alert(link).status_code, 400)
        self.post(self.alex, f"/supporters/{link}", label="Sam", relation="family", can_link="1")
        self.assertFalse(visible())
        self.post(self.alex, f"/supporters/{link}/delete")
        self.assertFalse(visible())
        self.assertNotIn("Alex", self.html(self.sam, "/portal"))

    def test_unchosen_supporter_sees_nothing(self):
        kim = self.account("kim", "supporter")
        link = self.link()
        self.link(kim)
        alert = self.alert(link).json["id"]
        self.assertEqual(kim.get(f"/portal/alerts/{alert}").status_code, 404)
        self.assertEqual(kim.get("/portal/updates").json, [])

    def test_invite_single_use_decline_and_expiry(self):
        kim = self.account("kim", "supporter")
        self.post(self.alex, "/supporters/new", label="A", relation="friend")
        code = re.search(r'class="code">(\w+)<', self.html(self.alex, "/supporters")).group(1)
        self.post(self.sam, "/portal/invite", code=code, answer="accept")
        self.post(kim, "/portal/invite", code=code, answer="accept")
        self.assertIn("No one yet", self.html(kim, "/portal"))
        self.post(self.alex, "/supporters/new", label="B", relation="friend")
        code = re.search(r'class="code">(\w+)<', self.html(self.alex, "/supporters")).group(1)
        with self.app.app_context():
            from safebuddy.models import run
            run("UPDATE supporter_links SET invite_expires = datetime('now', '-1 day') WHERE invite_code = ?", code)
        self.post(kim, "/portal/invite", code=code, answer="accept")
        self.assertIn("No one yet", self.html(kim, "/portal"))

    def test_bad_alert_input(self):
        for bad in ({}, [1], dict(category="call", supporters="1"), dict(category="call", supporters=[]),
                    dict(category="call", supporters=[True]), dict(category={}, supporters=[1])):
            self.assertEqual(self.api(self.alex, "/api/alerts", bad).status_code, 400, bad)

    # ----- D: profile -----
    def test_profile_update_and_delete(self):
        self.post(self.alex, "/profile", display_name="Lex", support_level="simple", sharing="on")
        self.assertEqual(self.alex.get("/api/me").json["user"]["support_level"], "simple")
        self.link()
        self.post(self.alex, "/profile/delete", password="wrong")
        self.assertEqual(self.alex.get("/profile").status_code, 200)
        self.post(self.alex, "/profile/delete", password=PW)
        self.assertEqual(self.alex.get("/profile").status_code, 302)
        self.assertIn("No one yet", self.html(self.sam, "/portal"))

    def test_sign_up_signs_you_in(self):
        c = self.app.test_client()
        r = self.post(c, "/register", username="new.person", display_name="New", password=PW, role="pwid", support_level="standard")
        self.assertEqual(r.headers["Location"], "/app")
        self.assertEqual(c.get("/api/me").json["user"]["name"], "New")
        # The app keeps each account's saved data apart, keyed by account number (never the name).
        self.assertRegex(self.html(c, "/app"), r'data-uid="\d+"')
        helper = self.app.test_client()
        r = self.post(helper, "/register", username="helper", display_name="Helper", password=PW, role="supporter", support_level="standard")
        self.assertEqual(r.headers["Location"], "/portal")
        taken = self.post(self.app.test_client(), "/register", username="alex", display_name="X", password=PW, role="pwid")
        self.assertIn("That user name is taken.", taken.get_data(as_text=True))

    def test_register_validation(self):
        c = self.app.test_client()
        good = dict(username="new", display_name="New", password=PW, role="pwid", support_level="simple")
        for bad in (dict(username="alex"), dict(username="a b"), dict(password="short"), dict(role="admin"),
                    dict(display_name="S1234567D"), dict(display_name=" "), dict(support_level="x")):
            self.post(c, "/register", **{**good, **bad})
            self.assertIsNone(c.get("/api/me").json["user"], bad)

    # ----- E: lessons -----
    def test_lessons_crud_and_visibility(self):
        lesson = dict(title="Prize", scenario="You won!", answer="scam", why="You did not join.")
        self.post(self.sam, "/portal/lessons/new", **lesson)
        self.post(self.sam, "/portal/lessons/new", **{**lesson, "title": "Bad", "answer": "maybe"})
        self.assertNotIn("Bad", self.html(self.sam, "/portal/lessons"))
        self.assertEqual(self.alex.get("/api/me").json["lessons"], [])
        self.link()
        self.assertEqual(len(self.alex.get("/api/me").json["lessons"]), 1)
        kim = self.account("kim", "supporter")
        self.assertEqual(kim.get("/portal/lessons/1").status_code, 404)
        self.post(self.sam, "/portal/lessons/1", **{**lesson, "title": "Lucky draw"})
        self.assertIn("Lucky draw", self.html(self.sam, "/portal/lessons?q=lucky"))
        self.assertNotIn("Lucky draw", self.html(self.sam, "/portal/lessons?q=%25zz"))
        self.post(self.sam, "/portal/lessons/1/delete")
        self.assertEqual(self.alex.get("/api/me").json["lessons"], [])

    # ----- pages -----
    def test_every_page_in_every_language(self):
        link = self.link()
        self.alert(link)
        self.api(self.alex, "/api/checks", dict(kind="link", masked="example.com", risk="amber"))
        for code in LANGS:
            for c, urls in ((self.alex, ("/", "/checks", "/checks/1", "/supporters", "/supporters/new", f"/supporters/{link}", "/alerts", "/profile")),
                            (self.sam, ("/portal", "/portal/alerts/1", "/portal/invite", "/portal/lessons", "/portal/lessons/new", "/profile")),
                            (self.app.test_client(), ("/login", "/register"))):
                c.set_cookie("lang", code)
                for url in urls:
                    self.assertEqual(c.get(url).status_code, 200, (code, url))

    def test_output_is_escaped(self):
        self.post(self.alex, "/supporters/new", label="<script>x</script>", relation="friend")
        self.assertNotIn("<script>x", self.html(self.alex, "/supporters"))

    def test_translations_complete(self):
        for key, values in TEXT.items():
            self.assertEqual(len(values), len(LANGS), key)
            self.assertTrue(all(values), key)


if __name__ == "__main__":
    unittest.main()
