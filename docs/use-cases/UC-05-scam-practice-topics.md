# UC-05 Practise Spotting Scams ("Scam Practice Mode")

**Author:** Yu Heng
**Project:** WDP – Scam Protection App for MINDS (PWIDs)

> The team doc labels this use case UC-04, the same ID as Nabila's [Scam Practice Mode](UC-04-scam-practice-mode.md). It is filed here as UC-05 so the two don't clash.

## Use case details

| Field | Details |
| --- | --- |
| **Use Case ID** | UC-05 (UC-04 in the team doc) |
| **Use Case Name** | Practise Spotting Scams ("Scam Practice Mode") |
| **Primary Actor** | PWID (mild to moderate support needs, age 13–60+) |
| **Secondary Actors** | MINDS trainer or trusted supporter (only in "Practise together", sitting beside the PWID; nothing is sent to them) |
| **Business Needs Addressed** | BN1 – Protective friction at risky moments; BN2 – Simple, non-judgemental risk messages; BN4 – Privacy and agency; BN5 – Different independence and support levels |
| **Description** | The PWID practises with pretend scam calls and messages in a safe space. Each scenario is clearly marked as practice. The PWID picks what they would do, and the app explains the warning sign in plain words, using the same traffic-light colours and safety questions as the real checks (UC-01, UC-03). Nothing is ever sent or called, and progress stays on the device. |

## Preconditions

1. The app is installed and the first-time walkthrough is completed.
2. Language and support level are chosen (a default is used if not set).
3. The practice scenarios are on the device.

## Trigger

- The PWID taps "Practise" on the home screen, **or**
- The PWID taps "Practise this kind of scam" after a Yellow or Red result in [UC-01 Check Unknown Number](UC-01-check-unknown-number.md) (Scott) or [UC-03 Pause & Check](UC-03-pause-and-check.md) (Kellie), **or**
- The PWID taps an optional weekly practice reminder they turned on.

## Main Flow (Basic Path)

1. The app shows practice topics as large picture cards: [Gaming and chats] [Job offers] [Bank and payments] [Love and friends] [Government and officers].
2. The PWID taps a topic (for example "Bank and payments").
3. The app shows a "PRACTICE: this is not real" banner and plays the first pretend scenario as a fake call or message screen (for example a call from "Bank Officer": "Your account is hacked. Tell me your OTP now.").
4. The app asks "What should you do?" with three large picture buttons (for example [Tell them the OTP] [Hang up and call my bank] [Get Help]).
5. The PWID chooses an answer.
6. The app shows feedback with a traffic-light colour and one warning sign highlighted:
   - **Safe choice (Green):** "Great choice! Your bank will never ask for your OTP."
   - **Risky choice (Red):** "That would be risky. They asked for your OTP. Let's try again." The PWID can try the question again.
7. The app repeats Steps 3 to 6 for the next scenario (3 scenarios per session).
8. The app shows a summary: stars earned, "You spotted 3 warning signs today", and one tip to remember (for example "Hang up and call back yourself").
9. The app saves the practice result to My Progress (unless saving is turned off in Settings).
10. The app offers [Practise again] [Choose another topic] [Home] and shows "Well done for practising!"

## Alternative Flows

- **A1 – Simple View (support level, Step 4):** two picture choices instead of three, one scenario per session, and the screen is read aloud automatically.
- **A2 – Two risky answers in a row (Step 6):** the app shows the safe answer with a short reason and moves on. No stars are taken away.
- **A3 – PWID picks Get Help or Call inside a scenario (Step 5):** the app shows "Good thinking! In real life this opens Get Help (UC-02)." Nothing is sent and no call is made.
- **A4 – Read-aloud (any step):** headphones/volume reminder, then the screen is read aloud in the chosen language.
- **A5 – View progress (Retrieve):** the PWID opens My Progress to see stars, topics finished and the date of each session.
- **A6 – Add a reminder note (Update):** on a finished topic, the PWID adds their own short note (for example "Call Mum before I pay anyone") or marks the topic "Practise again later".
- **A7 – Reset progress (Delete):** the PWID resets one topic or all progress, after a confirmation tap.
- **A8 – Practise after a real check (Trigger):** the app skips Step 1 and opens the topic that matches the real check (for example a Red result for a fake bank message opens "Bank and payments").
- **A9 – Weekly reminder (Update):** in Settings, the PWID turns a weekly practice reminder on or off and picks the day. It is off by default, and the reminder only says "Time to practise?" with no scam details.
- **A10 – Practise together:** the PWID taps [Practise together] at Step 1. The app shows larger screens for two people and a "Talk about it" prompt after each answer (for example "Have you had a call like this?"). Results are saved only on the PWID's device.

## Exception Flows

- **E1 – Scenario not available in the chosen language:** "This practice isn't ready in your language yet." The app offers [Use English with read-aloud] [Choose another topic].
- **E2 – PWID leaves in the middle of a session:** finished scenarios are saved and the unfinished one is dropped. Next time the app asks "Carry on where you stopped?" [Yes] [Start again].
- **E3 – Reminder note looks like private details (A6):** if the note looks like an OTP, password, NRIC or bank account number, the app shows "Please don't save private details here" and does not save it.

## Postconditions

- **Success:** the PWID has finished at least one scenario, seen the warning signs in plain words, and their progress is saved on the device.
- **Failure / cancel:** nothing is sent or shared, and unfinished scenarios are not saved.

## Business and Privacy Rules

- **BR1:** Every practice screen shows a "PRACTICE: this is not real" banner, so the PWID never mixes up practice with a real call or message.
- **BR2:** Practice mode never sends a message, places a call or alerts a supporter. Get Help and Call buttons are simulated only (Doc #14 Intentional Escalation).
- **BR3:** Scenarios use fictional names, numbers, banks and .example website addresses only (Doc #16 Demo / Sample Data Only).
- **BR4:** Feedback is short, plain and never blaming, and wrong answers carry no penalty (Doc #18 Traffic Light Risk Indicator).
- **BR5:** Scenarios use the same colours, icons and safety questions as the real checks, so the habit carries over to real life (Doc #17 Interactive Safety Checklist, Doc #19 Interactive Scam Practice Mode).
- **BR6:** Progress stays on the device and is not shared with supporters or used to build a profile (Doc #12 Local Preferences Only).
- **BR7:** Store only topic, date, scenarios finished, stars and an optional note. Never store OTPs, passwords, NRIC or bank details (Doc #15 Data Minimisation).
- **BR8:** The number of choices, scenarios and words follows the PWID's support level (BN5).

## Non-Functional Requirements

- Each scenario loads within 2 seconds and works offline.
- One session takes about 5 minutes or less.
- Large buttons and text, a picture beside every choice, MINDS colours and fonts.
- Supports multiple languages and read-aloud.

## CRUD Mapping

| Operation | Implementation |
| --- | --- |
| Create | Create a practice record when a session ends |
| Retrieve | View My Progress (stars, topics finished, past sessions) and the detail of one session |
| Update | Add or edit a reminder note on a topic, mark it "Practise again later", or turn the weekly reminder on or off. Stars and results cannot be changed |
| Delete | Reset one topic or clear all practice progress |

Stored fields: topic, date and time, scenarios finished, stars, "practise again later" flag, optional reminder note; weekly reminder on/off and day.

## UI Screens

1. Home screen with the Practise button
2. Choose a topic (picture cards)
3. Pretend call or message screen with the "PRACTICE" banner
4. "What should you do?" choice screen
5. Feedback screen (Green / Red with the warning sign)
6. Session summary with stars and a tip
7. My Progress list and detail (note, practise again later, reset)
8. "Practise this kind of scam" prompt on UC-01 / UC-03 results
9. Weekly reminder setting and Practise together screen

## Why Scam Practice Mode suits PWIDs

- **Learning by doing, not by reading.** Many PWIDs learn better from concrete, repeated practice than from rules or long explanations. Practising the same safe habit ("hang up and call back", "never share your OTP") makes it more likely to happen automatically when a real scammer calls. This also matches how MINDS teaches its learners through practice.
- **A calm place to learn.** Real scams work by rushing and scaring people, which makes it hard for anyone to think clearly. Practice Mode lets the PWID meet the same tricks with no time pressure and no real risk, so the first time they see a "bank officer asking for an OTP" is not the real one.
- **No mistakes with real consequences.** A wrong answer only leads to a gentle "Let's try again" with no penalty (BN2). In real life the same mistake could cost money.
- **No typing or reading load.** Every choice is a large picture button, and Simple View cuts it to two choices with read-aloud (BN5). The PWID never has to write a question or explain their situation.
- **Fully private and offline.** Nothing is sent, called or uploaded, and no outside service is used, so it follows every privacy rule in the group's design docs (Doc #5, #6, #12, #15) without exceptions.
- **The same answer every time.** Fixed scenarios give consistent, checked feedback, which matters for PWIDs who rely on clear and predictable rules.
- **Built around real life, not left on the shelf.** Practice is offered right after a real warning (A8), can be prompted by an optional reminder (A9), and can be done with a trainer or supporter (A10). This makes it a regular part of the app rather than a feature the PWID has to remember to open.
- **Ties the whole app together.** Scenarios use the same traffic-light colours and safety questions as UC-01 and UC-03, and show where Get Help (UC-02) would be used, so practice prepares the PWID to use the rest of the app.
