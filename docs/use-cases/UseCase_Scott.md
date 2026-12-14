# UC-01 – Personalised Safety & Accessibility Settings

**Author:** Scott  
**Project:** WDP – Scam Protection App for MINDS (PWIDs)

## Use Case Details

**Use Case ID:** UC-01

**Use Case Name:** Personalised Safety & Accessibility Settings

**Primary Actor:** PWID (mild to moderate support needs, aged 13–60+).

**Secondary Actors:** None required.

**Business Needs Addressed:**
- BN2 – Simple, non-judgemental risk messages.
- BN4 – Privacy and agency.
- BN5 – Different independence and support levels.

**Description:**

The PWID personalises the application according to their cognitive abilities, accessibility needs and level of independence. The app allows users to adjust text size, language, Simple View, read-aloud assistance and guidance levels. This helps PWIDs navigate the application comfortably and independently.

## Preconditions

1. The application is installed.
2. The first-time walkthrough is completed.
3. Default accessibility settings are available.

## Trigger

The PWID selects “Settings” followed by “Accessibility & Support” from the home screen.

## Main Flow (Basic Path)

1. The PWID opens Settings from the home screen.
2. The PWID selects “Accessibility & Support”.
3. The app displays the available personalisation options:
   - Text size (Small, Medium or Large).
   - Simple View.
   - Read-aloud assistance.
   - Preferred language.
   - Guidance level.
4. The PWID adjusts the settings according to their preferences.
5. The app displays a preview of the selected settings.
6. The PWID reviews the changes and selects “Save Settings”.
7. The app saves the preferences locally on the device.
8. The app applies the selected settings across all relevant features.
9. The app displays a confirmation message: “Your settings have been saved.”
10. The PWID returns to the home screen.

## Alternative Flows

**A1 – Simple View (Step 4)**

The PWID enables Simple View. The app displays shorter instructions, larger icons and fewer options on each screen.

**A2 – Read-Aloud Assistance (Step 4)**

The PWID enables read-aloud assistance. The app reads supported instructions, warnings and questions aloud in the selected language when requested.

**A3 – Change Language (Step 4)**

The PWID selects their preferred language. The app updates supported text and read-aloud assistance accordingly.

**A4 – Adjust Guidance Level (Step 4)**

The PWID selects one of the following guidance levels:
- Standard Guidance – Short instructions with essential information.
- Extra Guidance – More detailed, step-by-step instructions and reminders.

Both guidance levels retain essential safety warnings and checks.

**A5 – View Saved Settings**

The PWID opens Accessibility & Support to view their current preferences.

**A6 – Update Settings**

The PWID modifies previously saved preferences and saves the updated settings.

**A7 – Reset Settings**

The PWID selects “Reset to Default”. The app requests confirmation before removing personalised preferences and restoring the default settings.

**A8 – Cancel Changes**

The PWID exits Settings without saving. Previously saved preferences remain unchanged.

## Exception Flows

- E1 – Unable to save settings: The app informs the PWID that the changes could not be saved and allows them to try again.
- E2 – Read-aloud unavailable: The app displays a simple message and continues to provide written instructions.
- E3 – App unexpectedly closes: Previously saved settings remain unchanged when the app is reopened.
- E4 – No preferences selected: The app continues using its default accessibility settings.

## Postconditions

- Success: The PWID's personalised preferences are saved and applied across relevant application features.
- Failure / Cancel: Previously saved preferences remain unchanged.

## Business and Privacy Rules

- BR1: Personalised settings must be stored locally on the device.
- BR2: Accessibility preferences must not be automatically shared with trusted supporters.
- BR3: The PWID must be able to update their preferences at any time.
- BR4: Resetting personalised settings requires a confirmation tap.
- BR5: Instructions must use simple, supportive and non-judgemental language.

## CRUD mapping

- Create: save first personalised preferences after preview.
- Retrieve: view current saved preferences.
- Update: edit, preview and save preferences.
- Delete: reset preferences to defaults after confirmation.

Derived from the supplied use case; preferences remain local.

## AI Prompt Reviews

### First AI Prompt

This feature is designed for People with Intellectual Disabilities (PWIDs) using our SafeBuddy scam protection app with MINDS. Its purpose is to help PWIDs recognise suspicious requests involving their bank accounts, money, cards, Singpass details and SIM cards, and understand how to respond safely.

Please generate the following screens and user flow:

1. **Initial Safety Question**

   Display the question: "Someone wants your account or money help?"

   Provide simple options for the PWID to choose from.

   Include an option to start checking the situation together.

2. **Check Suspicious Activities**

   Ask the PWID simple Yes/No questions, one at a time:

   - Did someone ask to use your bank account or card?
   - Did someone ask you to receive and send money?
   - Did someone ask you to use your Singpass login or SIM card?
   - Did they promise you money or a gift for helping?

3. **Red STOP Warning**

   If the PWID identifies a suspicious activity, display a red STOP warning.

   Explain that someone asking to use their bank account or receive and transfer money may be trying to involve them in a money mule scam.

   Tell the PWID not to proceed.

   Provide clear next steps, such as [Say no] and [Get help].

4. **Say No Guidance**

   Display a screen titled "Say no".

   Give a simple example of what the PWID can say.

   Provide options such as [Block or ignore], [Tell a safe person], [Call ScamShield 1799] and [Done].

   Make the recommended next action clear.

5. **Ask Whether the PWID Already Did It**

   Ask "Did you already do it?"

   Provide [Yes] and [No] buttons.

   If the PWID already shared their account, card or personal details, guide them towards getting help immediately.

6. **Tell a Safe Person**

   Allow the PWID to contact a trusted supporter.

   Show a confirmation screen before sending the alert.

   Include a preview of the information that will be shared.

   Provide options to confirm or cancel.

7. **Show What the Supporter Can See**

   Display the exact message sent to the supporter.

   Clearly explain what information is not shared.

   Do not share private messages, transaction amounts, bank details or passwords.

8. **Confirm Successful Alert**

   Display a clear confirmation that the safe person has been notified.

   Use simple and reassuring language.

   Provide an option to return home or view My Guard Records.

9. **Call for Help**

   Include guidance for contacting the bank, police or ScamShield 1799.

   Use separate screens for each option.

   Include a confirmation before starting a call.

   Include a screen for unsuccessful calls.

10. **My Guard Records**

    Allow the PWID to view their saved safety records.

    Include options to open, update, filter and delete records.

    Include confirmation screens after updating or deleting records.

    Remind users not to save private details such as passwords, OTPs or full banking information.

### Reviews

**Yuheng:**

It would be helpful to include a preview of how the selected accessibility settings affect the app, along with a clear confirmation after saving, so PWIDs know their preferences have been applied.

**Nabila:**

When I tap "Tell a safe person", what will my supporter actually see, and how do I know the alert was sent? It would help to show a preview of the message and what is not shared (messages, amounts, bank details), plus a clear confirmation after sending and after saving to My Guard Records.

### Refined AI Prompt

Help me improve the low-fidelity wireframe for UC-04: Money Mule and Account Safety Guard based on the feedback received.

The current wireframe allows PWIDs to identify suspicious requests, receive safety advice, contact a safe person and manage their My Guard Records. However, users may not understand what information is shared with their supporters or know whether their help alert and Guard Record have been successfully saved.

Please make the following improvements:

1. **Add a Message Preview Before Sending**

   When the PWID selects "Tell a safe person", display a confirmation screen. Show the exact message that will be sent to their selected supporter. Use simple language to explain the purpose of the alert. Provide [Yes, send] and [No, go back] buttons.

2. **Clearly Explain What Is Not Shared**

   Include a section titled "What will not be shared". Explain that private messages, transaction amounts, bank details, passwords and OTPs will not be included. Make this information easy to understand using short sentences and simple visual indicators.

3. **Show What the Supporter Can See**

   After the alert is sent, display a screen titled "Here's what your safe person can see". Show the exact alert message received by the supporter. Make sure it matches the preview shown before sending.

4. **Improve Successful Sending Confirmation**

   After sending the alert, show a clear confirmation message such as "Your safe person has been told." Include a button to return to the Money Mule and Account Safety Guard or view My Guard Records. Make it clear that the alert was successfully sent.

5. **Improve My Guard Records Confirmation**

   After the PWID saves an incident to My Guard Records, show a confirmation message such as "Your record has been saved." Clearly indicate that the record has been saved successfully. Provide an option to view the saved record. Do not display sensitive banking information or private details in the saved record.

6. **Keep the Interface Accessible**

   Use large buttons and clear labels. Use short, simple sentences. Avoid showing too many options on one screen. Make the main action visually obvious. Include clear confirmation messages after important actions.

The improved wireframe should allow PWIDs to understand what information they are sharing, what their supporters can see, whether their alert was sent and whether their incident was saved successfully.
