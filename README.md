# SafeBuddy

A web app draft that helps persons with intellectual disability (ID) deal with **scam calls**.
It is designed around how [MINDS](https://www.minds.org.sg/resources/about-intellectual-disability/) supports persons with ID: visual aids, simple language, patience and choice.

> **Status:** draft. "SafeBuddy" is a placeholder name.

## Run it

You need Python 3. From the project folder:

```powershell
python -m http.server 5173 --directory webapp
```

Then open <http://localhost:5173>. There is nothing to install or build.

To see the app with sample contacts, go to **Me → Load demo people**.
This replaces any contacts already saved. Remove the button before release.

## What it does

| Screen | What the user can do |
| --- | --- |
| **First-run guide** | Pick a language, see 4 picture slides, type a name |
| **Home** | Hold the big button for 3 seconds to get help, check a number, tap what the caller said, call a help line |
| **Alert** | Open a ready-made SMS to up to 6 safe people, call ScamShield, or say "I am OK" |
| **People** | Add safe people by hand, or pick them from the phone |
| **Helper** | Tap pictures or type to get scam advice |
| **Learn** | See 6 scam signs, the A-C-T steps and a 6-question "Scam or Safe?" quiz |
| **Me** | Change name, language, text size and automatic read-aloud |

Languages: English, 中文, Bahasa Melayu, தமிழ். Most screens have a speaker button that reads the words aloud.

### How the number check works

The user types the number. The app compares it with the safe people list.

| Result | Rule |
| --- | --- |
| Known | The full number, including country code, matches a safe person |
| Overseas | Not a safe person, and starts with `+` but not `+65`, or `00` but not `0065` |
| Unknown | Anything else |

**A "known" result is not proof.** Caller ID can be faked, so the app still says never to give an OTP or password.

### Help lines

| Number | For |
| --- | --- |
| 1799 | ScamShield Helpline |
| 1800 255 0000 | Police hotline |
| 6479 5655 | MINDS office |

The app always asks before opening the phone dialler.

## How it fits MINDS

- **Colours:** blue `#00A5E3`, coral `#EF5B5D`, yellow `#FFF4B1`, ink `#344054`, read from minds.org.sg.
- **Fonts:** Sen for headings, Manrope for body text, also from minds.org.sg.
- **Text size:** 18px to start (minds.org.sg uses 15px), with two larger sizes.
- **Language:** short sentences, with pictures beside actions.
- **Practice:** the quiz explains every answer and stays encouraging.

The layout follows the team's reference mock-up. MINDS has not reviewed or endorsed this draft.

## Project files

```text
webapp/
  index.html             Page shell
  css/styles.css         Colours, fonts and layout
  js/app.js              Screens and logic
  js/i18n.js             All text in 4 languages
  sw.js                  Offline cache
  manifest.webmanifest   Install settings
  icons/icon.svg         App icon
.claude/launch.json      Local preview server settings
```

It is plain HTML, CSS and JavaScript. The name, settings and safe people are saved only in the browser (`localStorage`).

## Known limits

- **It does not detect incoming calls.** A web page cannot see who is calling. This needs native code in the Android app.
- **The alert does not send by itself.** It opens the phone's SMS app and the user must press send.
- **The helper is not AI yet.** It uses set replies and keyword matching.
- **"Get from my phone"** needs a browser with the Contact Picker API, such as Chrome on Android.
- **Read-aloud** depends on the voices on the device. Tamil and Malay may be missing.
- **Not tested on a real phone:** calls, SMS, contact picking, read-aloud and offline use.

## To do

- [ ] Native-speaker check of the Chinese, Malay and Tamil text
- [ ] Confirm the 1799 and police numbers, the overseas `+` rule and the A-C-T wording against official sources
- [ ] Review with MINDS staff and test with users
- [ ] Detect incoming calls (Android)
- [ ] Connect a real AI chatbot
- [ ] Build the APK
- [ ] Build the pitch-deck website with real data and a QR code to the app
- [ ] Remove "Load demo people"
