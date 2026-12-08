# SafeBuddy

A Flask web app that helps persons with intellectual disability (PWIDs) deal with **scam calls**, and with suspicious messages and links.
It is designed around how [MINDS](https://www.minds.org.sg/resources/about-intellectual-disability/) supports persons with ID: visual aids, simple language, patience and choice.

> **Status:** draft. "SafeBuddy" is a placeholder name. MINDS has not reviewed or endorsed it.

**Problem:** How might we use technology to (1) better protect PWIDs from scams and phishing through protective friction, and (2) enable co-monitoring of threats without infringing on a PWID's privacy or personal space?

## Run it

You need Python 3.10 or newer. In PowerShell, from the project folder:

```powershell
python -m venv .venv
```

```powershell
.venv\Scripts\python -m pip install -r requirements.txt
```

```powershell
.venv\Scripts\python -m flask --app safebuddy run
```

Open <http://localhost:5000>.

| Address | What it is |
| --- | --- |
| `/` | Public website: what SafeBuddy does, how it helps, Singapore scam data, MINDS values, partners |
| `/app` | The app. Needs sign-in. Phones get the phone layout, wide screens get the website layout |
| `/admin` | Admin page: open the app in phone or website view, plus totals only |
| `/login`, `/register` | Sign in and sign up |

### Demo logins

These are created automatically on start:

| User name | Password | Opens |
| --- | --- | --- |
| `username` | `password` | The app, as a PWID |
| `admin` | `password` | The admin page, with a Phone / Website switch in the app |

They are for the pitch demo only. Anyone who reads this README can sign in with them, so turn them off with `SAFEBUDDY_DEMO=0` before real people use the site. The admin account sees totals only, never anyone's checks, alerts, contacts or messages.

The website's data set is [safebuddy/static/data/sg-scams.csv](safebuddy/static/data/sg-scams.csv), with sources in [safebuddy/static/data/README.md](safebuddy/static/data/README.md).

### Putting the website on larp4ever.com

The domain `larp4ever.com` is not registered yet (public DNS has no record of it). To publish the site and have it update on every push to GitHub:

1. Register `larp4ever.com` with a domain registrar.
2. Create a Python web service on a host that deploys from GitHub on every push (for example Render). Build command `pip install -r requirements.txt gunicorn`, start command `gunicorn wsgi:application`.
3. Add `larp4ever.com` and `www.larp4ever.com` as custom domains on the host, and copy the DNS records it gives you into the registrar.
4. Set `SECRET_KEY` on the host. On a free plan the SQLite database resets when the service restarts, so accounts made there do not last.

For a local demo with fictional accounts:

```powershell
.venv\Scripts\python -m flask --app safebuddy seed-demo
```

This adds `alex` (PWID) and `sam` (supporter). The password for both is `demo-only-pass`. Do not use these on a public server.

### Open it on a phone

1. Connect the phone and the computer to the same Wi-Fi.
2. Start the server so other devices can reach it:

   ```powershell
   .venv\Scripts\python -m flask --app safebuddy run --host 0.0.0.0
   ```

3. Find the computer's address with `ipconfig` (the "IPv4 Address", for example `192.168.1.23`).
4. On the phone, open `http://192.168.1.23:5000`.

If the phone cannot connect, allow Python through Windows Firewall on private networks. Only do this on a trusted home or school network.

Over plain `http://`, phones do not allow installing the app, the offline cache or picking contacts. Those need `https://`, or `localhost` on the same device. Everything else works.

## Features

| | Feature | Create | View | Update | Delete |
| --- | --- | --- | --- | --- | --- |
| A | Safety checks | Save a check | List, search, filter | Edit note | One or all |
| B | Trusted supporters and consent | Invite | List, search | Topics, pause | Remove |
| C | Help requests and alerts | Send | List, filter, status | Change request, "I am OK", helping, resolved | Delete |
| D | Profile and support level | Register | Profile | Name, Simple View, sharing | Delete account |
| E | Learning content | New lesson | List, search | Edit | Delete |

Each team member's use case is in [docs/use-cases/](docs/use-cases/README.md). How the prototype's features map to them is in [docs/use-cases.md](docs/use-cases.md). The five business needs (BN1–BN5) and where each is met are in [docs/business-needs.md](docs/business-needs.md).

Also included: first-run guide, 4 languages, read-aloud, 3 text sizes, a traffic-light result, a yes/no safety checklist that can raise the light to red, warning signs named in plain words, "Check the official way", Scam Practice Mode (pretend calls and messages, stars kept on the phone), a scam helper, a practice quiz, search as you type, and a live notice for supporters.

## Privacy choices

| From our brief | How it works here |
| --- | --- |
| Check on the device first | `risk.js` checks numbers, messages and links in the browser. Contacts stay in the browser. |
| No silent logging | A check is saved only when the user presses Save. |
| Redacted details | The server only accepts masked values: 2 digits of a number, the site name of a link, nothing from a message. |
| Redacted alerts | A supporter sees a fixed sentence, such as "Alex paused on a call and asked for help." |
| Revocable consent | The user picks each supporter and topic, and can pause or remove at any time. It takes effect at once, also for old alerts. |
| No location | The app never asks for location. |
| Shared visibility | "My supporters" shows what supporters can and cannot see. Each help request shows its exact text before sending. |
| Private read-aloud | The first use shows "Others may hear. Use headphones?" |
| Local preferences | Language and text size stay in the browser. A cookie holds only the language. |
| Safer chatbot | A reminder is always shown. NRICs and runs of 6 or more digits are hidden. Chat is never sent or saved. |
| Confirm first | Calls and help requests always need a confirmation tap. |
| Data minimisation | Passwords are hashed. Records can be deleted, and deleting an account deletes its records. |

## Number and link checks

| Result | When |
| --- | --- |
| ✅ Known | The full number, with country code, is in the user's list |
| ⏸️ Be careful | Unknown local number, or a message or link with no clear danger signs |
| 🛑 Stop | Overseas number, or scam signs in a message or link |

"Known" is not proof, because caller ID can be faked. Messages and links are never marked safe. These are simple rules and will miss some scams.

## Project files

```text
safebuddy/
  __init__.py      App setup
  models.py        Python classes for the five features
  routes.py        Pages, JSON API, access rules
  validation.py    Input checks
  schema.sql       SQLite tables
  i18n.py          Text for the Jinja pages
  templates/       Jinja pages
  static/          App screens, styles, on-device checks, offline cache
tests/             Python and JavaScript tests
docs/              Use cases
```

The database and secret key are created in `instance/`, which is not committed.

## Tests

```powershell
.venv\Scripts\python -m unittest discover -s tests
```

```powershell
node --test tests/risk.test.js
```

## Known limits

- **It does not detect incoming calls.** A web page cannot see who is calling. This needs native Android code.
- **The helper is not AI yet.** It uses set replies and keyword matching.
- **Without an account, help uses SMS.** The user must press send in their message app.
- **Alerts refresh every 5 seconds while the page is open.** There are no push notifications.
- **The supporter pages are in English only.** Lessons appear in the language the supporter wrote them in.
- **Sign-in limits are kept in memory** and reset when the server restarts.
- **Anyone can register as a supporter,** but they see nothing until a PWID gives them an invite code.
- **Not tested on a real phone:** calls, SMS, contact picking, read-aloud and offline use.
- **Before hosting:** use HTTPS, set `SECRET_KEY` and `SAFEBUDDY_HTTPS=1`, and use a production server.

## To do

- [ ] Native-speaker check of the Chinese, Malay and Tamil text
- [ ] Confirm the 1799 and police numbers, the overseas `+` rule and the A-C-T wording against official sources
- [ ] Review with MINDS staff and test with users
- [ ] Excel export and upload (optional in the brief)
- [ ] Real AI chatbot
- [ ] Detect incoming calls and build the APK
- [ ] Pitch-deck website with real data and a QR code
- [ ] Figma prototype and slides
