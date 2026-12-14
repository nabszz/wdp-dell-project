# Ask the Safety Helper ("Scam Question Chatbot")

Author: Yu Heng | Project: WDP – Scam Protection App for MINDS (PWIDs)

## Use case details

| Field | Details |
| --- | --- |
| Use Case ID | UC-05 |
| Use Case Name | Ask the Safety Helper ("Scam Question Chatbot") |
| Primary Actor | PWID (mild–moderate support needs, age 13–60+) |
| Secondary Actors | AI chatbot service (answers questions); Trusted supporter (only if the PWID chooses Get Help, via UC-02 Request Help from Trusted Supporter – Praga) |
| Business Needs Addressed | BN1 – Protective friction at risky moments; BN2 – Simple, non-judgemental risk messages; BN3 – Easy help requests; BN4 – Privacy and agency; BN5 – Different independence and support levels |
| Description | The PWID asks a question about something that worries them, by tapping a ready-made question or typing in their own words. The Safety Helper answers in short, plain sentences with an icon, never says something is "safe", and always ends with one safe next step, such as checking a message (UC-03) or getting help (UC-02). Private details are removed on the device before the question is sent. |

## Preconditions

1. The app is installed and the first-time walkthrough is completed.
2. Language and support level are chosen (a default is used if not set).
3. The device has an internet connection.

## Trigger

The PWID taps "Ask the Safety Helper" on the home screen.

## Main flow (basic path)

1. The app shows a reminder card: "Don't type your NRIC, bank number, password or OTP here." [OK]
2. The app shows the chat screen with large quick-tap questions: [Someone wants money] [Is this job real?] [Someone says they are from the bank] [I already shared something].
3. The PWID taps a quick-tap question or types their own question.
4. Before sending, the app checks the question on the device and hides anything that looks like an NRIC, OTP, password, card or bank account number.
5. The app sends only the cleaned question and the PWID's language and support level to the chatbot service.
6. The Safety Helper replies in up to three short sentences, with an icon and a traffic-light colour (for example Red: "This sounds like a scam. Real banks never ask for your OTP.").
7. The reply always ends with one to three next-step buttons: [Check a message (UC-03)] [Check a number (UC-03)] [Get Help (UC-02)].
8. The PWID chooses a next step or asks another question.
9. When the PWID closes the chat, the app asks "Save this chat?" [Yes] [No].
10. If Yes, the app saves a short summary to Chat History on the device and shows "Asking was the right thing to do."

## Alternative flows

- **A1 – Simple View (support level, Step 2):** typing is hidden. The PWID uses quick-tap questions only, and replies are one sentence and read aloud automatically.
- **A2 – Private details found (Step 4):** the app shows "I hid your private details to keep you safe" with the hidden part replaced by [hidden], and asks "Send it like this?" [Send] [Change it].
- **A3 – PWID says they already shared money or details (Step 6):** the Safety Helper replies "That's okay. Let's get help now." and shows [Get Help] and [Call Scam Hotline 1799] first.
- **A4 – Get Help (Step 8):** opens UC-02 Request Help from Trusted Supporter (Praga). Nothing is sent until the confirmation tap there.
- **A5 – Read-aloud (any step):** headphones/volume reminder, then the screen is read aloud in the chosen language.
- **A6 – Update (history):** the PWID renames a saved chat or adds a short note (for example "It was a scam").
- **A7 – Delete (history):** the PWID deletes one saved chat or clears all chat history, after a confirmation tap.

## Exception flows

- **E1 – No internet connection:** "I can't answer right now." The app offers [Check a message (UC-03)] [Check a number (UC-03)], which work offline, and [Call Scam Hotline 1799].
- **E2 – Chatbot does not reply within 10 seconds or gives an error:** "Sorry, I'm stuck. Let's try another way." with the same buttons as E1.
- **E3 – Question is off-topic or the reply cannot be checked:** the Safety Helper says "I can only help with scams and staying safe" and shows the quick-tap questions again.
- **E4 – Message sounds like the PWID is in danger or very upset:** the app stops the chat and shows [Get Help] and [Call Scam Hotline 1799] in large buttons.

## Postconditions

- **Success:** the PWID got a plain answer and a safe next step; no private details left the device; a summary is saved only if the PWID chose Yes.
- **Failure / cancel:** nothing is saved.

## Business and privacy rules

- **BR1:** Remind the PWID not to type NRIC, bank details, passwords or OTPs, and use quick-tap questions to reduce typing (Doc #13 Minimise Sensitive Data in Chatbot Prompts).
- **BR2:** Private details are hidden on the device before anything is sent (Doc #5 Local / On-Device Check First, Doc #15 Data Minimisation).
- **BR3:** Only the cleaned question, language and support level are sent. No contacts, message history or name are sent.
- **BR4:** The chatbot service must not keep or learn from the PWID's questions.
- **BR5:** Replies never say "safe" or "real". The strongest positive message is "I didn't find a clear warning. Stay careful." (same rule as UC-03).
- **BR6:** Replies are short, plain and never blaming, use the traffic-light colours and always end with a next step (Doc #18 Traffic Light Risk Indicator).
- **BR7:** The Safety Helper only talks about scams and staying safe, and does not give money, legal or medical advice.
- **BR8:** Chats are saved only when the PWID chooses, as a short summary, and can be deleted anytime (Doc #6 No Silent Spying, Doc #15 Data Minimisation).
- **BR9:** Demo and pitch use fictional questions only (Doc #16 Demo / Sample Data Only).

## Non-functional requirements

- Reply shown within 5 seconds; timeout after 10 seconds (E2).
- Large buttons and text, icons beside every option, MINDS colours and fonts.
- Supports multiple languages and read-aloud.
- The chatbot service is called from the Flask back end, never directly from the app, so the service key is not stored on the phone.

## CRUD mapping

| Operation | Implementation |
| --- | --- |
| Create | Save a chat summary when the PWID taps Yes at the end of a chat |
| Retrieve | View the Chat History list and open one saved chat |
| Update | Rename a saved chat or add a note. The Safety Helper's replies cannot be changed |
| Delete | Delete one saved chat or clear all chat history |

Stored fields: date and time, chat title, topic chips used, final traffic-light colour, next step chosen, optional note. Full chat text is not stored.

## UI screens (for Figma )

1. Home screen with the Ask the Safety Helper button
2. Privacy reminder card
3. Chat screen with quick-tap questions
4. "I hid your private details" check
5. Reply with traffic-light colour and next-step buttons
6. "Save this chat?" prompt
7. Chat History list and detail (rename, note, delete)

## AI Prompt Reviews

### First AI Prompt

I'm making a low-fidelity wireframe for my use case (UC-05 Ask the Safety Helper) for our scam protection app for PWIDs with MINDS. The PWID chats with a Scam helper about a suspicious call and gets one simple safety tip. Every screen has the title "Scam helper" and a bottom bar with Home, People, Helper, Learn and Me, with Helper selected. Please make these screens:

1. Chat screen: The Helper asks "Hi! What did the caller say?" Below it are six topic buttons in two columns: [Money] [OTP / Password] [Police / Bank] [Prize] [Guess who] [Link / App]. Show an example chat where the PWID says "They asked for my OTP." and the Helper replies "Never give your OTP or password." At the bottom, add a Message box and a [Send] button so the PWID can type their own question.
2. One result screen for each topic. Each shows "You selected: [topic]", one short safety tip, and three buttons: [Tell my safe people] [Call 1799 (demo)] [Choose another topic]. The tips are:
   - Money: "Do not send money. Hang up now."
   - OTP / Password: "Never give your OTP or password. Hang up."
   - Police / Bank: "Do not share money or passwords over the phone. Verify independently."
   - Prize: "If you did not join, be suspicious. Do not share an OTP."
   - Guess who: "Hang up and call your friend using a number you already have."
   - Link / App: "Do not click or download. Ask a safe person."

### Reviews

**Nabila:**

How many questions are there before I get an answer? I can't tell how far along I am. After the "Say no" card there are also many buttons (Tell a safe person, Call ScamShield, Done) and I'm not sure which one to press first.

**Kellie:**

All the icons/buttons feel overwhelming. I’m not sure where all the icons/buttons lead me to?

### Refined AI Prompt

Help me improve the low-fidelity wireframe for UC-05 Ask the Safety Helper based on the feedback from Nabila and Kellie.

The current wireframe contains many buttons, icons and actions, which may overwhelm PWIDs and make it difficult for them to understand what to do next. Please make the following improvements:

1. **Make the User's Progress Clear**

   If the user needs to complete multiple steps before receiving an answer, show a simple progress indicator. Use clear labels such as "Step 1 of 2" or "Step 2 of 2". Avoid making the user feel that they must answer too many questions before receiving help. For simple topic selections, provide the safety advice immediately without unnecessary steps.

2. **Simplify the Buttons**

   Reduce the number of buttons displayed on each screen. Avoid displaying too many actions at the same time. Make the most important action visually prominent. Place less important actions separately or under a secondary option. After showing a safety warning, clearly highlight the recommended next action.

3. **Make Button Actions Clear**

   Use descriptive button labels so PWIDs understand what happens when they tap them. For example, explain the difference between:

   - [Tell my safe people]
   - [Call Scam Hotline 1799]
   - [Choose another topic]

   Ensure each button leads to the correct screen or action.

4. **Improve Navigation**

   Keep the bottom navigation bar consistent. Avoid unnecessary icons or decorative elements. Use simple, recognisable icons with text labels. Ensure users can easily return to the previous screen or home screen.

5. **Improve Safety Advice Screens**

   Keep safety advice short and easy to understand. Use consistent red STOP and amber BE CAREFUL warning indicators. After showing a warning, recommend one main action instead of presenting several equally prominent choices. Provide a clear way to get further help if the user is still unsure.

6. **Maintain Accessibility**

   Use large buttons and readable text. Use simple and familiar words. Avoid complicated instructions. Provide enough spacing between buttons. Ensure users can understand the purpose of each screen without needing assistance.

The final wireframe should feel simple, organised and reassuring. PWIDs should be able to understand their progress, identify the most important action and navigate the Scam Helper without feeling overwhelmed.
