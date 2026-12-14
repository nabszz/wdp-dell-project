# Use Case: Request Help from Trusted Supporter

**Author:** Praga

**Project:** WDP – Scam Protection App for MINDS (PWIDs)

| Field | Details |
| --- | --- |
| **Use Case ID** | UC-02 |
| **Use Case Name** | Request Help from Trusted Supporter |
| **Primary Actor** | PWID (Person with Intellectual Disability, mild–moderate, age 13–60+) |
| **Secondary Actors** | Trusted Supporter (caregiver / family / sibling), Singapore Scam Hotline (ScamShield Helpline 1799) |
| **Business Needs Addressed** | BN3 – Easy help requests and consented alerts to trusted supporters; BN4 – Privacy and agency for the PWID |
| **Description** | The PWID asks for help with one tap when they feel unsure or see a risk warning. The app confirms before sending, alerts only supporters the PWID has approved, shares only minimal details, and shows the PWID exactly what was sent. |

## Preconditions

1. The PWID has installed the app and completed the first-time walkthrough.

2. The PWID has added at least one trusted supporter and given consent for help alerts.

3. The device has an internet or phone connection.

## Trigger

- The PWID taps the **“Get Help”** button on the home screen, **or**

- The PWID taps **“Get Help”** after a Red/Amber traffic-light warning (from UC-03 Pause & Check).

## Main Flow (Basic Path)

1. The PWID taps **“Get Help”**.

2. The app shows three large options with icons:

   - Call my supporter

   - Message my supporter

   - Call Scam Hotline

3. The PWID selects **“Message my supporter”**.

4. The app shows the list of approved supporters (photo + name, e.g. “Mum”).

5. The PWID selects a supporter.

6. The app asks for confirmation in plain words: **“Send help message to Mum?”** [Yes] [No]

7. The PWID taps **Yes**.

8. The app sends a **redacted alert** to the supporter, e.g. *“Alex needs help with an unknown number.”* (No message contents, chat history or full phone number are shared.)

9. The app shows a **“Here’s what Mum can see”** screen with the exact alert text.

10. The app saves the help request in the PWID’s check history.

11. The app shows: **“Mum has been told. You did the right thing.”** with a button to return home.

## Alternative Flows

**A1 – Call supporter (Step 3)**

1. The PWID selects “Call my supporter” and chooses a supporter.

2. The app asks: “Call Mum now?” [Yes] [No]

3. The PWID taps Yes and the call is placed. Continue at Step 10.

**A2 – Call Scam Hotline (Step 3)**

1. The PWID selects “Call Scam Hotline”.

2. The app asks: “Call the Scam Hotline 1799?” [Yes] [No]

3. The PWID taps Yes and the call is placed. Continue at Step 10.

**A3 – PWID cancels (Step 6)**

1. The PWID taps **No**.

2. Nothing is sent. The app returns to the Get Help screen with the message “No message was sent.”

**A4 – Urgent Help with location (Step 2)**

1. The PWID taps **“Urgent Help”** and turns on “Share my location”.

2. The app shows a clear **“Location ON”** banner.

3. Location is attached to this one alert only and switches off automatically after the request ends.

**A5 – Read-aloud (any step)**

1. The PWID taps the speaker icon.

2. The app shows a headphones/volume reminder, then reads the screen aloud in the chosen language.

## Exception Flows

**E1 – No trusted supporter set up**

1. The app says “You have not added a helper yet.”

2. The app offers two choices: [Add a helper] or [Call Scam Hotline].

**E2 – Alert fails to send (no connection)**

1. The app shows “Message could not be sent.”

2. The app offers [Try again] or [Call Scam Hotline].

**E3 – Supporter does not respond within 10 minutes**

1. The app asks: “Mum has not replied. Do you want to call the Scam Hotline?” [Yes] [No]

## Postconditions

- **Success:** The chosen supporter or hotline has been contacted; only minimal details were shared; the PWID has seen what was sent; the request is saved in check history.

- **Failure/Cancel:** No alert or call was made; no data was shared.

## Business Rules / Privacy Rules

- **BR1:** Alerts go only to supporters the PWID has approved (Doc #8 Explicit, Revocable Consent).

- **BR2:** A confirmation tap is always required before calling or sending (Doc #14 Intentional Escalation).

- **BR3:** Alerts contain only the minimum needed – no message contents or chat threads (Doc #7 Redacted Details).

- **BR4:** Location is shared only during Urgent Help with a visible “Location ON” status (Doc #9 No Always-On Location Tracking).

- **BR5:** The PWID can always see what supporters received (Doc #10 Shared Visibility).

- **BR6:** The PWID can pause or remove a supporter at any time in Settings.

## Non-Functional Requirements

- Large buttons and text, icons beside every option, MINDS colours and fonts.

- Maximum 3 taps from home screen to sending help.

- Supports multiple languages and read-aloud.

## UI Screens (for Figma – Nab)

1. Home screen with large **Get Help** button

2. Choose help type (Call supporter / Message supporter / Call Hotline)

3. Choose supporter

4. Confirmation screen (Yes / No)

5. “Here’s what Mum can see” screen

6. Location ON banner (Urgent Help)

## AI Prompt Reviews

### First AI Prompt

Help me generate a low-fidelity wireframe. This is the basic flow:

1. The PWID taps “Get Help”.
2. The app shows three large options with icons:
   - Call my supporter
   - Message my supporter
   - Call Scam Hotline
3. The PWID selects “Message my supporter”.
4. The app shows the list of approved supporters (photo + name, e.g. “Mum”).
5. The PWID selects a supporter.
6. The app asks for confirmation in plain words: “Send help message to Mum?” [Yes] [No]
7. The PWID taps Yes.
8. The app sends a redacted alert to the supporter, e.g. “Alex needs help with an unknown number.” (No message contents, chat history or full phone number are shared.)
9. The app shows a “Here’s what Mum can see” screen with the exact alert text.
10. The app saves the help request in the PWID’s check history.
11. The app shows: “Mum has been told. You did the right thing.” with a button to return home.

### Reviews

**Scott's Review:**

After saving the accessibility settings, I’m not sure if the selected preferences have actually been applied to the app.

**Yu Heng's Review:**

It would be helpful to add clearer confirmation messages when adding trusted supporters or requesting help, so PWIDs know whether their actions were successful. They should also be able to understand what information is being shared with their supporters.

### Refined AI Prompt

Help me improve the low-fidelity wireframe for the Request Help from Trusted Supporter feature.

Based on the feedback, improve the confirmation and feedback screens to ensure PWIDs understand whether their help requests have been successfully sent.
Include a screen showing exactly what information will be shared with the selected supporter. Use simple language, large buttons and clear visual indicators to communicate successful requests, unsuccessful requests and pending responses.
Also ensure that the process of adding or selecting trusted supporters provides clear confirmation so PWIDs know which supporters are approved and available to contact.
