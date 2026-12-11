# UC-03: Check a Suspicious Call, Message or Link (“Pause & Check”)

Author: Kellie | Project: WDP – Scam Protection App for MINDS (PWIDs)

Scam attempts reach a PWID as a call, a message or a link, so one check covers all three. The PWID picks what to check, the app looks for warning signs on the phone, asks only the questions it still needs, and shows a Green, Amber or Red result with the safest next step.

## Use case details

| Field | Details |
| --- | --- |
| Use Case ID | UC-03 |
| Use Case Name | Pause & Check |
| Primary Actor | PWID (mild–moderate support needs, age 13–60+) |
| Secondary Actors | None. A trusted supporter is involved only if the PWID chooses Ask for help (via UC-02). |
| Business Needs Addressed | BN1 – Protective friction at risky moments; BN2 – Simple, non-judgemental risk messages; BN4 – Privacy and agency; BN5 – Different independence and support levels |
| Description | The PWID types or pastes a phone number, a message or a website address. For a number, the app compares it with the PWID’s safe people on the phone and spots overseas numbers pretending to be local. For a message or link, it looks for warning signs such as requests for money, OTPs or passwords, pressure, prizes and lookalike websites. It then asks a short yes/no checklist, shows a Green, Amber or Red result, and offers the safest next step. It never calls the number, opens the link or shares anything automatically. |

### Preconditions

1. The app is installed and the first-time walkthrough is completed.
2. Language and support level are chosen (defaults are used if not set).
3. For number checks: the PWID has added their safe people (typed in or picked from the phone’s contacts). They are stored on the phone only. If not, see E4.

### Triggers

- **T1:** the PWID gets a call from a number they do not know and opens Check something → Number.
- **T2:** the PWID is on a call that worries them, hangs up (following the app’s rule “Stop. Hang up. Ask a safe person.”) and checks the number.
- **T3:** the PWID gets a suspicious message or link and opens Check something → Message or Link.

### Main flow (basic path)

1. The PWID opens **Check something **on the home screen and picks **Number**, **Message **or **Link**.
2. The app shows a privacy note: “We check only this. We will not send it to anyone. Nothing is opened or called.” [OK]
3. The PWID types or pastes the number, message or link and taps **Check**.
4. The app checks it on the phone. Nothing is uploaded.
   - **Number:** compares it with the safe people list and flags numbers that start with “+” but not “+65” as overseas.
   - **Message or link:** looks for requests for money, bank details, passwords, OTP or NRIC; pressure or threats; unexpected prizes, jobs or returns; lookalikes of official names; shortened or unusual website addresses.
5. The app shows the first result with an icon and one plain line, for example Amber “Be careful”: “We do not know this number.” For a message, the matching phrases are highlighted in plain words (for example “They want money fast”).
6. The app asks only the checklist questions the check could not answer, one per screen with large Yes / No buttons (if Simple View is on: at most 2 questions; otherwise at most 4):
   - “Were you expecting this?”
   - “Do they want money?”
   - “Do they want your OTP or password?”
   - “Are they rushing or scaring you?”
7. The PWID answers. The app raises the light when an answer shows a risk, for example Red “Stop”: “Your answers show this may be a scam. Do not send money or share details.” Answers can raise the light but never lower it.
8. The app shows the next steps: [Stop and close] [Ask for help] [Call ScamShield 1799] and, for a message or link, [Check the official way]. A [Save to my checks] button is also shown.
9. The PWID chooses an option, for example Save to my checks. The app saves a masked record only: type, a masked value (the last 2 digits of a number, or the website name of a link), the light colour, the warning categories and the date.
10. The app shows “You did the right thing by checking.”

### What the lights mean

| Light | When | Message |
| --- | --- | --- |
| Green | The number is one of the PWID’s safe people, or a message or link shows no clear warning | “Known: This is Mum.” or “No clear warning found. Stay careful.” |
| Amber | The number is not known, or the app is not sure | “Be careful.” or “I’m not sure. Check with someone you trust.” |
| Red | An overseas number, a clear warning sign, or a risky answer | “This may be a scam. Do not send money, share details or open the link.” |

### Alternative flows

- **A1 – Number is one of the PWID’s safe people (Step 4):** the app shows Green “Known: This is Mum.” It still reminds: “Caller ID can be faked. Never give your OTP or password.”
- **A2 – Overseas number (Step 4):** the number starts with “+” but not “+65”. In Singapore, calls from overseas show a “+” in front. The app shows Red straight away: “This call is from overseas. Scammers often call from overseas pretending to be local.” Continue at Step 8.
- **A3 – All answers are No (Step 7):** for an unknown number the light stays Amber: “Still be careful. If you are not sure, ask a safe person.” The app never says “safe” for an unknown number. For a message or link where no warning signs were found, the light is Green: “No clear warning found. Stay careful. Never share your OTP.”
- **A4 – PWID says “I was expecting this” but warning signs were found (Step 6):** the light stays at least Amber, with “Still check the official way.”
- **A5 – Ask for help (Step 8):** opens UC-02 Request Help from Trusted Supporter. The supporter sees only “Alex paused and asked for help.”, never the number, message or link. Nothing is sent until the confirmation tap there.
- **A6 – Check the official way (Step 8):** the app shows 3 steps with icons: open your saved app, type the website yourself, or call the number on your card.
- **A7 – Read-aloud (any step):** the PWID taps the speaker. The first time, the app reminds them others may hear and suggests headphones, then reads the screen in the chosen language.
- **A8 – View, update and delete checks (signed in):**
   - **Retrieve:** the PWID opens My checks and searches or filters by colour and type.
   - **Update:** the PWID adds a short note (for example “Said he was from the bank”) or marks the outcome (“It was a scam / It was OK / Not sure”). The light colour cannot be changed.
   - **Delete:** the PWID deletes one check or all checks after a confirmation tap.

### Exception flows

- **E1 – Nothing entered:** “Please type or paste something to check.” The field stays open.
- **E2 – Not a phone number, or not a website address:** “Please check what you typed.” The field stays open.
- **E3 – Message unreadable, too long, or in a language the app cannot check:** Amber, “I can’t check this well. Ask someone you trust.” [Ask for help]
- **E4 – No safe people added yet (Number):** the result also says “Your safe people are not added yet, so every number looks unknown.” with an [Add person] button.
- **E5 – Note looks like private details (A8):** if the note contains an NRIC or a long number, the app refuses to save it: “Do not save your NRIC, bank number, password or OTP.”

### Postconditions

- **Success:** the PWID sees a colour, one plain reason and a safe next step. The number was not called and the link was not opened. The full text is discarded after the check. A masked record is saved only if the PWID tapped Save.
- **Failure / cancel:** no result is shown and nothing is saved.

### Business and privacy rules

- **BR1:** The check runs on the phone. The contact list, the full number and any pasted text are never uploaded (Doc #5 Local / On-Device Check First).
- **BR2:** Only checks the PWID starts are saved. No background call logging and no reading of messages (Doc #6 No Silent Spying).
- **BR3:** Saved checks keep only the type, a masked value (last 2 digits of a number, website name of a link, nothing for a message), the colour, warning categories, an optional note and outcome, and the date. Never the full text, a full number, a full URL, an OTP or a password (Doc #15 Data Minimisation).
- **BR4:** The checklist runs before advice and only unanswered questions are asked. Answers can raise the light but never lower it. An unknown number is never shown as Green, and the app never says “safe” (Doc #17 Interactive Safety Checklist).
- **BR5:** Results use Green / Amber / Red, an icon and one short sentence, and never blame the PWID (Doc #18 Traffic Light Risk Indicator).
- **BR6:** Calling a hotline or a supporter always needs a confirmation tap. Nothing reaches a supporter unless the PWID chooses Ask for help, and then only redacted details (Doc #14 Intentional Escalation, Doc #7 Redacted Details).
- **BR7:** The demo and pitch use fictional numbers, messages and .example addresses only (Doc #16 Demo / Sample Data Only).

### Non-functional requirements

- Result shown within 2 seconds, and the check works offline.
- Large buttons and text, an icon beside every option, MINDS colours and fonts.
- English, 中文, Bahasa Melayu and தமிழ், with read-aloud.

### CRUD mapping

| Operation | Implementation |
| --- | --- |
| Create | Save a masked check after the PWID taps Save |
| Retrieve | My checks list with search and filters, and the detail of one check |
| Update | Add or edit a short note or the outcome. The light colour is locked |
| Delete | Delete one check, or all checks after confirmation |

Stored fields: check ID, PWID ID, type (number, message or link), masked value, light colour, warning categories, note, outcome, date and time.

### UI screens

1. Home screen with **Check something** and the Number / Message / Link tabs
2. Entry screen with the privacy note (type a number, or paste a message or link)
3. Result: Green / Amber / Red with one reason and highlighted phrases
4. Checklist (one Yes/No question per screen)
5. Next steps: Stop, Ask for help, Call 1799, Check the official way, Save
6. My checks list, detail with note and outcome, delete confirmation

## Demo scenarios

- **Number:** a fictional call from +44 20 7946 0958. It is not in the safe people list and starts with “+” but not “+65”, so the app shows Red straight away: “This call is from overseas.”
- **Message:** “Your parcel is waiting. Pay $1.20 within ten minutes at delivery-check.example.” The app flags an unexpected payment request, pressure to act quickly, an unverified website and possible delivery-company impersonation. It shows Red and suggests opening the delivery company’s saved app, or typing its website yourself, instead of tapping the link.
