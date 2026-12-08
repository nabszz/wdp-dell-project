# UC-01 Check an Unknown Caller

**Author:** Scott
**Project:** WDP – Scam Protection App for MINDS (PWIDs)

> Draft for Scott to review. It builds on his first use case, "Check Unknown Number", and matches how the number check works in the prototype.

## Use case details

| Field | Details |
| --- | --- |
| **Use Case ID** | UC-01 |
| **Use Case Name** | Check an Unknown Caller |
| **Primary Actor** | PWID (Person with Intellectual Disability, mild–moderate, age 13–60+) |
| **Secondary Actors** | None (a trusted supporter only if the PWID chooses Get Help, via [UC-02](UC-02-request-help.md)) |
| **Business Needs Addressed** | BN1 – Protective friction at risky moments; BN2 – Simple, non-judgemental risk messages; BN4 – Privacy and agency |
| **Description** | A number the PWID does not know calls them, or has just called. The PWID types or pastes the number. The app compares it with the PWID's safe people on the phone, spots overseas numbers pretending to be local, shows a traffic-light result and walks the PWID through a short yes/no checklist before they call back, answer or act on what the caller said. |

## Preconditions

1. The app is installed and the first-time walkthrough is completed.
2. The PWID has added their safe people (typed in or picked from the phone's contacts). They are stored on the phone only.

## Trigger

- The PWID gets a call from a number they don't know and opens **"Check something" → Number**, **or**
- The PWID is on a call that worries them, hangs up (following the app's rule "Stop. Hang up. Ask a safe person.") and checks the number.

## Main Flow (Basic Path)

1. The PWID opens **Check something** on the home screen and picks **Number**.
2. The PWID types or pastes the number and taps **Check**.
3. The app compares the number with the safe people list **on the phone**. Nothing is uploaded.
4. The number is not in the list and starts with +65 or has no "+".
5. The app shows an **Amber** light, "Be careful", with an icon and one plain line: **"We do not know this number."**
6. The app offers **[Answer 3 questions]**. The PWID taps it.
7. The app asks one question per screen with large Yes / No buttons:
   - "Do they want money?"
   - "Do they want your OTP or password?"
   - "Are they rushing or scaring you?"
8. The PWID answers **Yes** to one question.
9. The app raises the light to **Red**, "Stop": **"Your answers show this may be a scam. Do not send money or share details."**
10. The app shows next steps: **[Ask for help]** **[Call ScamShield 1799]** **[Save to my checks]**.
11. The PWID taps **Save to my checks**. The app saves a masked record only: the last 2 digits, the light colour and the date.

## Alternative Flows

**A1 – Number is one of the PWID's safe people (Step 4)**
1. The app shows a **Green** light, "Known": "This is Mum."
2. It still reminds: "Caller ID can be faked. Never give your OTP or password."

**A2 – Overseas number (Step 4)**
1. The number starts with "+" but not "+65". In Singapore, calls from overseas show a "+" in front.
2. The app shows **Red** straight away: "This call is from overseas. Scammers often call from overseas pretending to be local."
3. Continue at Step 10.

**A3 – All answers are No (Step 8)**
1. The light stays **Amber**: "Still be careful. If you are not sure, ask a safe person." The app never says "safe" for an unknown number.

**A4 – Ask for help (Step 10)**
1. Opens [UC-02 Request Help from Trusted Supporter](UC-02-request-help.md). The supporter sees only "Alex paused on a call and asked for help.", never the number.

**A5 – Read-aloud (any step)**
1. The PWID taps the speaker. The first time, the app reminds them others may hear and suggests headphones, then reads the screen in the chosen language.

**A6 – View, update and delete checks (account signed in)**
1. **Retrieve:** the PWID opens My checks and searches or filters by colour and type.
2. **Update:** the PWID adds a short note, for example "Said he was from the bank". The light colour cannot be changed.
3. **Delete:** the PWID deletes one check or all checks after a confirmation tap.

## Exception Flows

- **E1 – No safe people added yet:** the result also says "Your safe people are not added yet, so every number looks unknown." with an **[Add person]** button.
- **E2 – Not a phone number:** "Please check what you typed." The field stays open.
- **E3 – Note looks like private details (A6):** if the note contains an NRIC or a long number, the app refuses to save it: "Do not save your NRIC, bank number, password or OTP."

## Postconditions

- **Success:** the PWID sees a colour, one plain reason and a safe next step. A masked record is saved only if the PWID tapped Save.
- **Failure / cancel:** no result is shown and nothing is saved.

## Business Rules / Privacy Rules

- **BR1:** The check runs on the phone. The contact list and the full number are never uploaded (Doc #5 Local / On-Device Check First).
- **BR2:** Only checks the PWID starts are saved. No background call logging (Doc #6 No Silent Spying).
- **BR3:** Saved checks keep only the last 2 digits, the colour, an optional note and the date (Doc #15 Data Minimisation).
- **BR4:** Answers can raise the light but never lower it. Unknown numbers are never shown as Green (Doc #17 Interactive Safety Checklist).
- **BR5:** Results use Green / Amber / Red, an icon and one short sentence, and never blame the PWID (Doc #18 Traffic Light Risk Indicator).
- **BR6:** Calling a hotline or a supporter always needs a confirmation tap (Doc #14 Intentional Escalation).

## Non-Functional Requirements

- Result shown within 2 seconds, and the check works offline.
- Large buttons and text, an icon beside every option, MINDS colours and fonts.
- English, 中文, Bahasa Melayu and தமிழ், with read-aloud.

## CRUD Mapping

| Operation | Implementation |
| --- | --- |
| Create | Save a masked check after the PWID taps Save |
| Retrieve | My checks list with search and filters, and the detail of one check |
| Update | Add or edit a short note. The light colour is locked |
| Delete | Delete one check, or all checks after confirmation |

**Stored fields:** check ID, PWID ID, type (number), masked value (last 2 digits), light colour, note, date and time.

## UI Screens

1. Home screen with **Check something** and the Number tab
2. Number entry
3. Result: Green / Amber / Red with one reason
4. Three-question checklist (one Yes/No per screen)
5. Next steps: Ask for help, Call 1799, Save
6. My checks list, detail with note, delete confirmation
