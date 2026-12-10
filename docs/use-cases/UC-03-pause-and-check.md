# Check a Suspicious Message/Link (“Pause & Check”)

Author: Kellie | Project: WDP – Scam Protection App for MINDS (PWIDs)

## Use case details

| Field | Details |
| --- | --- |
| Use Case ID | UC-03 |
| Use Case Name | Check a Suspicious Message or Link (“Pause & Check”) |
| Primary Actor | PWID (mild–moderate support needs, age 13–60+) |
| Secondary Actors | Trusted supporter (only if the PWID chooses Get Help, via UC-02) |
| Business Needs Addressed | BN1 – Protective friction at risky moments; BN2 – Simple, non-judgemental risk messages; BN4 – Privacy and agency; BN5 – Different independence and support levels |
| Description | The PWID pastes a suspicious message or website address. The app finds warning signs on the device, asks a few yes/no questions, shows a traffic-light result, and suggests the safest next step. It never opens the link and never shares the content automatically. |

### Preconditions

1. The app is installed and the first-time walkthrough is completed.
2. Language and support level are chosen (a default is used if not set).

### Trigger

The PWID taps “Check a message or link” on the home screen.

### Main flow (basic path)

1. The app shows two large buttons with icons: [Paste a message] [Paste a link].
2. The app shows a privacy note: “We check only this. We will not send it to anyone. Nothing is opened.” [OK]
3. The PWID pastes the content and taps “Check”.
4. The app looks for warning signs on the device: requests for money, bank details, passwords, OTP or NRIC; pressure or threats; unexpected prizes, jobs or returns; lookalikes of official names; shortened or unusual website addresses.
5. The app shows the warning signs in plain words, with the matching phrases highlighted (for example “They want money fast”).
6. The app asks only the checklist questions the detection could not answer, one per screen with large Yes / No buttons (Simple View: at most 2 questions; otherwise at most 4):

      - “Were you expecting this?”
      - “Are they asking for money?”
      - “Are they asking for your password or OTP?”
      - “Are they rushing or scaring you?”
7. The app shows the final light, using the higher of the detected risk and the checklist risk:

      - **Green:** “No clear warning found. Stay careful.”
      - **Yellow:** “I’m not sure. Check with someone you trust.”
      - **Red:** “This may be a scam. Do not open the link or send anything.”
8. The app offers up to three buttons: [Stop and close] [Check the official way] [Get Help].
9. The PWID chooses an option.
10. The app saves a redacted record to the check history (unless saving is turned off in Settings) and shows “You did the right thing by checking.”

### Alternative flows

  - **A1 – Nothing risky found and all answers safe (Step 7):** Green, with the reminder “Never share your OTP.”
  - **A2 – PWID says “I was expecting this” but warning signs were found:** the light stays at least Yellow, with “Still check the official way.”
  - **A3 – Get Help (Step 9):** opens UC-02. Nothing is sent until the confirmation tap there.
  - **A4 – Check the official way:** the app shows 3 steps with icons: open your saved app, type the website yourself, or call the number on your card.
  - **A5 – Read-aloud (any step):** headphones/volume reminder, then the screen is read aloud in the chosen language.
  - **A6 – Update (history):** the PWID adds a personal note or marks the outcome (“It was a scam / It was OK / Not sure”). The calculated risk result stays locked.
  - **A7 – Delete (history):** the PWID deletes one check or clears all history, after a confirmation tap.

### Exception flows

  - **E1 – Nothing pasted:** “Please paste something to check.” The field stays open.
  - **E2 – Content unreadable, too long, or in a language the app cannot check:** Yellow, “I can’t check this well. Ask someone you trust.” [Get Help]
  - **E3 – Link does not look like a website address:** “This doesn’t look like a website address.” The field stays open.

### Postconditions

  - **Success:** the PWID sees a colour, the reasons and a next step; the link was never opened; the full text is discarded after the check; a redacted record is saved.
  - **Failure / cancel:** nothing is saved.

### Business and privacy rules

  - **BR1:** Analysis runs on the device; content is never uploaded or stored (Doc #5 Local / On-Device Check First).
  - **BR2:** Only checks the PWID starts are saved; no background reading of messages (Doc #6 No Silent Spying).
  - **BR3:** Store only check type, date/time, risk level, warning categories, status and an optional note. Never store full text, OTPs, passwords or full URLs (Doc #15 Data Minimisation).
  - **BR4:** The checklist runs before advice, and only unanswered questions are asked (Doc #17 Interactive Safety Checklist).
  - **BR5:** Results use colour, icon and short plain words, and are never blaming (Doc #18 Traffic Light Risk Indicator).
  - **BR6:** User answers can raise but never lower a detected risk, and the app never says “safe”.
  - **BR7:** Nothing reaches a supporter unless the PWID uses Get Help, and then only redacted details with a confirmation tap (Doc #7 Redacted Details, Doc #14 Intentional Escalation).
  - **BR8:** Demo and pitch use fictional messages and .example addresses only (Doc #16 Demo / Sample Data Only).

### Non-functional requirements

  - Result shown within 2 seconds.
  - Large buttons and text, icons beside every option, MINDS colours and fonts.
  - Supports multiple languages and read-aloud.

### CRUD mapping

| Operation | Implementation |
| --- | --- |
| Create | Create a safety-check record after a message or link is checked |
| Retrieve | View the history list and the detail of a previous check |
| Update | Add a note or set the outcome (resolved, scam, OK, not sure). The calculated risk result cannot be overwritten |
| Delete | Delete one check or clear all history |

Stored fields: check type, date and time, risk level, warning-sign categories, status, optional user note.

### UI screens

1. Home screen with the Check a message or link button
2. Choose message or link
3. Privacy note and paste screen
4. Warning signs with highlighted phrases
5. Checklist (one Yes/No question per screen)
6. Traffic-light result with next steps
7. History list and detail (note, outcome, delete)
