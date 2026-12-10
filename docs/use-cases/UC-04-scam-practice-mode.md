# Use Case: Practise Spotting Scams ("Scam Practice Mode")

**Author:** Nabila
**Project:** WDP – Scam Protection App for MINDS (PWIDs)

| Field | Details |
| --- | --- |
| **Use Case ID** | UC-04 |
| **Use Case Name** | Practise Spotting Scams ("Scam Practice Mode") |
| **Primary Actor** | PWID (Person with Intellectual Disability, mild–moderate, age 13–60+) |
| **Secondary Actors** | MINDS Trainer (adds and updates practice scenarios; never sees the PWID's real checks) |
| **Business Needs Addressed** | BN1 – Protective friction at risky moments (rehearsed before it is needed); BN2 – Simple, non-judgemental risk messages; BN5 – Support for different independence levels |
| **Description** | The PWID practises with pretend calls, messages and links in a safe space. They tap the clues that look wrong, choose what to do, and get gentle feedback and stars. The practice uses the same traffic light, checklist questions and Get Help button as the real app (UC-01, UC-02, UC-03), so the steps feel familiar when a real scam happens. MINDS trainers can add new scenarios as new scams appear. |

## Preconditions

1. The PWID has installed the app and completed the first-time walkthrough.
2. Language, Simple View on/off, and age group (Youth 13–19 / Adult 20–59 / Senior 60+) are set. A default is used if not set.
3. At least one active practice scenario exists in the scenario bank (sample scenarios ship with the app).

## Trigger

  - The PWID taps **"Practice"** on the home screen, **or**
  - After finishing a real check (UC-01 or UC-03), the app offers: **"Want to practise this kind of scam?"** [Yes] [Not now]

## Main Flow (Basic Path)

1. The PWID taps **"Practice"**.
2. The app shows three large tiles with icons: **Phone call**, **Message**, **Link / website**, plus a **My Stars** button.
3. The PWID chooses **Message**.
4. The app picks a scenario that matches the PWID's age group and level. For example:

      - Youth: "Free game skins! Log in here"
      - Adult: "Part-time job, earn $500 a day"
      - Senior: "Your bank account is locked"
5. The app shows a pretend phone screen with a **"PRACTICE – this is not real"** banner that stays at the top the whole time.
6. The app asks: **"Tap the parts that look wrong."**
7. The PWID taps parts of the message. Each correct tap lights up with an icon and a short reason, for example:

      - "Asks for your OTP"
      - "Rushing you"
      - "Strange website address"
8. When the PWID taps **"Done"**, the app shows any clues they missed. It highlights them one by one with a friendly reason. Nothing is marked as "wrong".
9. The app asks: **"What will you do?"** with three large buttons:

      - [Stop and close]
      - [Get Help]
      - [Do what they say]
10. The PWID taps **Stop and close**.
11. The app shows the **Red** traffic light (the same one used in UC-01 and UC-03) with one **Remember card**, for example: **"Real banks never ask for your OTP."** This is read aloud if read-aloud is on.
12. The app gives 1–3 stars: one for finding clues, one for a safe choice, one for finishing.
13. The app saves the practice attempt: scenario, date, clues found, choice and stars. No free text is saved.
14. The app shows **"Great practising!"** with [Try another] [Back to home].

## Alternative Flows

**A1 – PWID chooses "Do what they say" (Step 10)**

1. The app shows a calm pause screen with no red X and no alarm sound: **"In real life, this could lose your money. Let's look at the clues together."**
2. The app replays the message with the clues already highlighted.
3. The PWID is offered the choice again. Only the safe choice moves forward. This is errorless learning: the PWID always finishes on the right action.
4. Continue at Step 11. Stars for a safe choice are not given on this attempt.

**A2 – PWID practises Get Help (Step 10)**

1. The app shows a pretend version of the UC-02 Get Help screens with a pretend supporter ("Practice Helper").
2. The PWID goes through the same steps: choose helper, then confirm.
3. The app shows: **"This was practice. No one was told."** No real alert, call or message is sent.
4. Continue at Step 11 with full stars for a safe choice.

**A3 – Phone call scenario (Step 3)**

1. The app shows a pretend incoming call screen, for example "+65 8123 4567" with a "+" in front of a local-looking number.
2. Instead of a voice recording, the app shows short speech bubbles of what the caller says, for example "I am from the police. You must pay now." Read-aloud can read them.
3. The PWID taps the clues, such as the "+" sign, "police", "pay now".
4. Continue at Step 8.

**A4 – Simple View is on (any step)**

  - Only one clue per scenario and only two choices: [Stop] [Get Help].

**A5 – Adaptive level (after Step 13)**

  - Three safe attempts in a row: the next scenario is one level harder (more subtle clues).
  - Two attempts that needed A1: the next scenario is one level easier.

**A6 – View My Stars (Retrieve)**

1. The PWID taps **My Stars**.
2. The app shows stars per scam type (call / message / link) and a **"Tricks I know"** list of Remember cards collected.
3. The PWID can tap a card to hear it again.

**A7 – Reset my practice (Delete)**

1. In My Stars, the PWID taps **"Start fresh"**.
2. The app asks: **"Delete all your practice stars? This cannot be undone."** [Yes] [No]
3. On Yes, all of the PWID's practice attempts are deleted.

**A8 – Read-aloud (any step)**

1. The PWID taps the speaker icon.
2. The app shows a headphones/volume reminder, then reads the screen aloud in the chosen language.

**A9 – MINDS Trainer manages the scenario bank**

1. The trainer logs in to the **Trainer view**.
2. **Create:** the trainer adds a scenario with these fields:

      - type (call / message / link)
      - age group and level
      - pretend sender
      - message text
      - clue spots, each with a short reason
      - Remember card text
3. **Retrieve:** the trainer sees the list of scenarios and can filter it by type, age group and level.
4. **Update:** the trainer edits a scenario, for example to match a new scam trend.
5. **Delete:** the trainer archives or deletes a scenario after a confirmation tap. Archived scenarios are no longer shown to PWIDs. Past attempts keep their record.

## Exception Flows

**E1 – No scenario matches the PWID's age group and level**

  - The app picks a general scenario of the same type and shows it normally.

**E2 – PWID leaves in the middle of a scenario**

  - Nothing is saved. Next time, the app asks: **"Start that practice again?"** [Yes] [Pick another]

**E3 – Trainer form is invalid (A9)**

  - Required fields are missing, or no clue spot is marked: "Please mark at least one clue."
  - Text is too long for a phone screen: "Please make the message shorter."

**E4 – Trainer enters a real-looking phone number or website (A9)**

  - The app blocks saving: **"Please use a pretend number or an .example website."**
  - Only numbers from a fictional range and .example addresses are allowed (Doc #16).

## Postconditions

  - **Success:** the PWID has practised spotting clues and choosing a safe action, sees their stars, and a practice attempt is saved. No real message, alert or call was sent.
  - **Failure / cancel:** nothing is saved.

## Business Rules / Privacy Rules

  - **BR1:** Every practice screen shows the "PRACTICE – this is not real" banner, so practice is never mistaken for a real message (Doc #19 Interactive Scam Practice Mode).
  - **BR2:** Practice never sends anything. Get Help practice uses a pretend helper (Doc #14 Intentional Escalation).
  - **BR3:** Links in scenarios are pictures of text, not real links, and cannot be opened.
  - **BR4:** Scenarios use only fictional numbers, fictional names and .example addresses (Doc #16 Demo / Sample Data Only).
  - **BR5:** Practice progress is private to the PWID. Supporters and trainers cannot see a PWID's stars unless the PWID chooses to share them (Doc #8 Explicit, Revocable Consent; Doc #10 Shared Visibility).
  - **BR6:** No timers or countdowns. Practice is never rushed, which is the opposite of how scammers work.
  - **BR7:** Feedback is always positive or neutral: no red X, no buzzer, no "wrong" or "careless" (Doc #18 Traffic Light Risk Indicator).
  - **BR8:** Practice uses the same words, colours, checklist questions and buttons as UC-01, UC-02 and UC-03, so what is learnt transfers to real checks.
  - **BR9:** Only these fields are stored: scenario ID, date and time, clues found (number), choice, stars. The PWID can delete them anytime (Doc #15 Data Minimisation).

## Non-Functional Requirements

  - Large buttons and text, icons beside every option, MINDS colours and fonts.
  - Tap targets for clues are large enough for users with weaker fine motor skills.
  - Each scenario takes under 2 minutes.
  - Supports multiple languages and read-aloud.

## CRUD Mapping

| Entity | Operation | Implementation |
| --- | --- | --- |
| **PracticeAttempt** (PWID) | Create | Save an attempt after a scenario is finished |
|   | Retrieve | My Stars screen: stars per scam type and "Tricks I know" cards |
|   | Update | Replaying a scenario updates its best stars and marks its Remember card as collected |
|   | Delete | "Start fresh" deletes all attempts after a confirmation tap |
| **Scenario** (MINDS Trainer) | Create | Add a new practice scenario with clue spots and a Remember card |
|   | Retrieve | List and filter scenarios by type, age group and level |
|   | Update | Edit text, clues, level or Remember card |
|   | Delete | Archive or delete a scenario after a confirmation tap |

**Stored fields:**

  - **PracticeAttempt:** attempt ID, PWID ID, scenario ID, date and time, clues found, choice, stars
  - **Scenario:** scenario ID, type, age group, level, pretend sender, message text, clue spots (text + reason), Remember card, status (active / archived)

## Links to Other Use Cases

  - **UC-01 Check Unknown Number (Scott):** the call scenarios rehearse the same checklist and traffic light.
  - **UC-02 Request Help from Trusted Supporter (Praga):** practised safely in A2 with a pretend helper.
  - **UC-03 Pause & Check (Kellie):** the message and link scenarios rehearse the same warning signs; after a real check, UC-03 can offer practice.

## UI Screens (for Figma – Nab)

1. Home screen with the **Practice** button
2. Practice home: Call / Message / Link tiles and My Stars
3. Pretend phone screen with the PRACTICE banner (message, call and link versions)
4. Tap-the-clues screen with highlighted clues and reasons
5. "What will you do?" choice screen
6. Calm pause screen (A1)
7. Result screen: traffic light, Remember card, stars
8. My Stars and "Tricks I know"
9. Trainer view: scenario list, and add/edit scenario form
