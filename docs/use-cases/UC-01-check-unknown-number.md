# UC-01 Check Unknown Number

**Author:** Scott
**Project:** WDP – Scam Protection App for MINDS (PWIDs)

| Field | Details |
| --- | --- |
| **Use Case ID** | UC-01 |
| **Use Case Name** | Check Unknown Number |
| **Primary Actor** | PWID (Person with Intellectual Disability, mild–moderate, age 13–60+) |
| **Secondary Actors** | None |
| **Business Needs Addressed** | BN1 – Protective friction at risky moments; BN2 – Simple, non-judgemental risk messages |
| **Description** | The PWID checks whether a phone number is safe. The app compares it with the PWID's synced contacts on the device, shows a traffic-light risk result, and guides the PWID through a simple yes/no safety checklist before they act. |

## Preconditions

1. The PWID has installed the app and completed the first-time walkthrough.
2. The PWID has synced their contacts into the app's safe list (stored on the device only).

## Trigger

- The PWID receives a call or message from a number and taps **"Check Number"**, **or**
- The PWID types or pastes a number into the **"Check Number"** screen.

## Main Flow (Basic Path)

1. The PWID taps **"Check Number"** on the home screen.
2. The app shows the number field (auto-filled if opened from a call/message).
3. The PWID taps **"Check"**.
4. The app compares the number with the synced contacts **on the device** (nothing is uploaded).
5. The number is **not** in the contacts list.
6. The app shows a **Yellow** traffic light with an icon and plain message: **"I don't know this number. Let's be careful."**
7. The app starts the **Safety Checklist** with large Yes / No buttons, one question per screen:
   - "Do you know this person?"
   - "Are they asking for money or a bank transfer?"
   - "Are they asking for your password, OTP or NRIC?"
   - "Are they rushing you or scaring you?"
8. The PWID answers each question.
9. If any answer is risky, the app changes the light to **Red** and shows: **"This could be a scam. Don't send money or share details."**
10. The app shows next-step buttons: **[Block number]** **[Ignore]** **[Get Help]**
11. The PWID chooses an option.
12. The app saves this check (number, result, date) in the check history.

## Alternative Flows

**A1 – Number is in contacts (Step 5)**
1. The app shows a **Green** light: "This number is in your contacts (Mum)."
2. The app reminds: "If they ask for money or passwords, still be careful." Use case ends.

**A2 – All checklist answers are safe (Step 9)**
1. The light stays **Yellow** with "Seems okay, but stay careful. Never share your OTP."
2. Continue at Step 10.

**A3 – PWID taps Get Help (Step 11)**
1. The app opens [UC-02 Request Help from Trusted Supporter](UC-02-request-help.md) (Praga).

**A4 – Read-aloud (any step)**
1. The PWID taps the speaker icon.
2. The app shows a headphones/volume reminder, then reads the screen aloud in the chosen language.

**A5 – PWID saves suspicious number (Step 11)**
1. The PWID taps "Save as suspicious".
2. The number is marked so future checks show **Red** immediately.

## Exception Flows

**E1 – Contacts not synced**
1. The app says "Your contacts are not added yet."
2. The app offers [Sync contacts now] or [Check anyway] (checklist only).

**E2 – Invalid number entered**
1. The app shows "This number doesn't look right. Please check again." and keeps the field open.

## Postconditions

- **Success:** The PWID sees a traffic-light result and knows the next safe step; the check is saved in history only because the PWID triggered it.
- **Failure:** No result is shown; nothing is saved.

## Business Rules / Privacy Rules

- **BR1:** Number checks run on the device first; the address book is never uploaded (Doc #5 Local / On-Device Check First).
- **BR2:** Only checks the PWID starts are saved – no background logging of calls or SMS (Doc #6 No Silent Spying).
- **BR3:** The safety checklist must run before advice for unknown numbers (Doc #17 Interactive Safety Checklist).
- **BR4:** Results use Green / Yellow / Red colours, icons and short plain words (Doc #18 Traffic Light Risk Indicator).
- **BR5:** Messages are non-judgemental – never "You were careless" or "You were stupid".
- **BR6:** Only needed fields are stored (number, result, date); the PWID can delete history anytime (Doc #15 Data Minimisation).

## Non-Functional Requirements

- Result shown within 2 seconds.
- Large buttons and text, icons beside every option, MINDS colours and fonts.
- Supports multiple languages and read-aloud.

## UI Screens (for Figma – Nab)

1. Home screen with **Check Number** button
2. Enter / confirm number screen
3. Traffic-light result screen (Green / Yellow / Red)
4. Safety Checklist (one Yes/No question per screen)
5. Advice screen with [Block] [Ignore] [Get Help]
