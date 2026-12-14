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

Help me generate a low-fidelity wireframe for UC-01: Personalised Safety & Accessibility Settings.

This feature is designed for People with Intellectual Disabilities (PWIDs) using our SafeBuddy scam protection app with MINDS. Its purpose is to allow PWIDs to personalise the app according to their accessibility needs and preferences. This is the basic flow:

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

### Reviews

**Yuheng:**

It would be helpful to include a preview of how the selected accessibility settings affect the app, along with a clear confirmation after saving, so PWIDs know their preferences have been applied.

**Nabila:**

When I tap "Tell a safe person", what will my supporter actually see, and how do I know the alert was sent? It would help to show a preview of the message and what is not shared (messages, amounts, bank details), plus a clear confirmation after sending and after saving to My Guard Records.

### Refined AI Prompt

Help me improve the low-fidelity wireframe for UC-01: Personalised Safety & Accessibility Settings based on the feedback received.

The current wireframe allows PWIDs to adjust their accessibility preferences, but users may not be certain how their selected settings will affect the app or whether their changes have been successfully saved and applied.

Please make the following improvements:

1. **Improve Settings Preview**
   Include a preview screen showing how the selected preferences will affect the app. Provide examples of different text sizes: Small, Medium and Large. Show how Simple View changes the interface by reducing unnecessary information. Include a preview of read-aloud assistance. Show how different preferred languages affect the displayed text. Demonstrate how the selected guidance level changes the instructions. Include a combined preview showing all selected preferences together.
2. **Improve Save Confirmation**
   After the PWID selects "Save Settings", display a clear confirmation message. Use simple wording such as "Your settings have been saved." Make it clear that the selected preferences have been applied. Provide an option to return home or continue using the app.
3. **Show Settings Applied Across the App**
   Include examples of how the selected preferences affect other SafeBuddy screens. Ensure that text size, Simple View, read-aloud assistance, language and guidance preferences remain consistent across relevant features.
4. **Improve Error and Unsaved Changes Screens**
   If saving fails, explain clearly that the settings could not be saved. Provide an option to try saving again. If the PWID leaves without saving, explain that their changes will be discarded. Provide clear options to save, discard or continue editing.
5. **Improve Accessibility**
   Use large buttons and readable text. Use simple and familiar words. Clearly highlight selected options. Avoid overwhelming the PWID with too many choices. Keep the navigation consistent. Make each screen's purpose clear.

The final wireframe should allow PWIDs to confidently personalise their accessibility settings, preview the changes, save their preferences and understand that the selected settings have been successfully applied throughout the app.
