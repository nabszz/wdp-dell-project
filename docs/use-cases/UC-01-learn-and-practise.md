# UC-01 Interactive Scam Practice Mode ("Learn & Practise")

**Author:** Scott
**Project:** WDP – Scam Protection App for MINDS (PWIDs)

> Scott replaced his earlier use case, "Check Unknown Number", with this one. The team doc labels it UC-05. It is filed here as UC-01 so each team member keeps one ID and it doesn't clash with Yu Heng's UC-05.

## Use case details

| Field | Details |
| --- | --- |
| **Use Case ID** | UC-01 (UC-05 in the team doc) |
| **Use Case Name** | Interactive Scam Practice Mode ("Learn & Practise") |
| **Primary Actor** | PWID (mild–moderate support needs, age 13–60+) |
| **Secondary Actors** | None required |
| **Business Needs Addressed** | BN1 – Protective friction at risky moments; BN2 – Simple, non-judgemental risk messages; BN4 – Privacy and agency; BN5 – Different independence and support levels |
| **Description** | The PWID learns how to recognise and respond to common scams through interactive fictional scenarios. The app provides simple questions, visual guidance and encouraging feedback to help the PWID build confidence and develop safer digital habits independently. |

## Preconditions

1. The app is installed and the first-time walkthrough is completed.
2. Language and support level are chosen (default settings are used if not set).
3. Fictional scam scenarios are available in the app.

## Trigger

The PWID taps "Learn & Practise" on the home screen.

## Main Flow (Basic Path)

1. The app displays different scam categories using large buttons and icons:
   - Suspicious messages
   - Unknown callers
   - Fake prizes
   - Money and payment scams
   - Password and OTP scams
2. The PWID selects a scam category.
3. The app displays a fictional scam scenario using simple text and illustrations.
4. The app asks a question based on the scenario.
5. The PWID selects an answer using large answer buttons.
6. The app checks the selected answer.
7. The app provides immediate feedback:
   - Correct: "Well done! That was a good choice."
   - Incorrect: "That's okay. Let's learn what to do."
8. The app explains the warning signs and suggests a safer action.
9. The PWID continues to the next question.
10. Upon completion, the app displays a progress summary and an encouraging message.
11. The app saves the practice progress locally, unless progress saving is turned off in Settings.
12. The PWID chooses to practise again, select another category or return to the home screen.

## Alternative Flows

- **A1 – Incorrect answer (Step 7):** The app explains the warning signs and allows the PWID to try again.
- **A2 – Read-aloud (any step):** The app reads the scenario, questions and available answers aloud in the chosen language.
- **A3 – Simple View (Step 3):** The app displays shorter scenarios with simpler language and fewer answer choices.
- **A4 – Exit practice (any step):** The PWID exits the activity and chooses whether to save completed questions, if saving is enabled.
- **A5 – Repeat practice (Step 12):** The PWID repeats a previously completed scenario to improve their understanding.
- **A6 – View progress:** The PWID views previously completed activities and their learning progress.
- **A7 – Delete progress:** The PWID deletes an individual practice record or clears all practice history after a confirmation tap.

## Exception Flows

- **E1 – No answer selected:** The app displays "Choose an answer to continue." The PWID remains on the question screen.
- **E2 – Scenario unavailable:** The app displays "This activity is not available right now" and returns to the category selection screen.
- **E3 – App unexpectedly closes:** Previously saved progress remains available when the app is reopened.
- **E4 – Unable to save progress:** The app informs the PWID that their progress could not be saved without preventing them from continuing.

## Postconditions

- **Success:** The PWID completes a practice activity, receives feedback and learns how to respond appropriately to potential scams. Practice progress is saved locally unless saving is disabled.
- **Failure / cancel:** Incomplete questions are not recorded. Previously saved progress remains unchanged.

## Business and Privacy Rules

- **BR1:** All practice scenarios must use fictional messages, names, telephone numbers and website addresses.
- **BR2:** The app must never request actual passwords, OTPs, banking details or sensitive personal information.
- **BR3:** Feedback must use simple, encouraging and non-judgemental language.
- **BR4:** The app must explain why an action is risky instead of only marking an answer as incorrect.
- **BR5:** Practice progress is stored locally on the device.
- **BR6:** Practice results are never automatically shared with trusted supporters.
- **BR7:** The PWID can repeat or exit a practice activity at any time.
- **BR8:** Practice history can only be deleted after a confirmation tap.
- **BR9:** Practice scenarios and answer choices must accommodate different cognitive abilities and support levels.

## Non-Functional Requirements

- Feedback is displayed within 2 seconds.
- Large buttons, readable text and clear icons are used throughout the activity.
- Consistent MINDS colours and fonts are used.
- Supports multiple languages and read-aloud functions.
- Practice activities are accessible without an internet connection.
- Simple navigation with minimal distractions.

## CRUD Mapping

| Operation | Implementation |
| --- | --- |
| Create | Create a practice record when the PWID completes a question or activity, if saving is enabled |
| Retrieve | View previous practice activities and learning progress |
| Update | Update the practice record when the PWID completes additional questions or repeats an activity |
| Delete | Delete an individual practice record or clear all practice history after confirmation |

**Stored fields:** Scenario ID, scam category, date and time, number of correct answers, total questions, completion status.

## UI Screens

1. Home screen with the "Learn & Practise" button
2. Scam category selection screen
3. Fictional scam scenario with simple text, illustrations and read-aloud options
4. Interactive question screen with large answer buttons
5. Feedback screen with explanations, warning signs and recommended actions
6. Completion screen with a progress summary and encouraging message
7. Practice history and individual progress records
8. Delete practice record or reset progress confirmation screen
