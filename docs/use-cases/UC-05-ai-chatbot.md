# UC-05 Ask SafeBuddy (AI Scam Helper Chatbot)

**Author:** Yu Heng
**Project:** WDP – Scam Protection App for MINDS (PWIDs)

## Use case details

| Field | Details |
| --- | --- |
| **Use Case ID** | UC-05 |
| **Use Case Name** | Ask SafeBuddy (AI Scam Helper Chatbot) |
| **Primary Actor** | PWID (mild–moderate support needs, age 13–60+) |
| **Secondary Actors** | AI language model service (receives only redacted text); trusted supporter (only if the PWID chooses Get Help, via [UC-02](UC-02-request-help.md)) |
| **Business Needs Addressed** | BN1 – Protective friction at risky moments; BN2 – Simple, non-judgemental risk messages; BN4 – Privacy and agency; BN5 – Different independence and support levels |
| **Description** | The PWID describes, in their own words or with quick-tap buttons, what a caller or message said. The AI chatbot answers in short, easy sentences, names the warning signs, and always ends with one safe next step. Private details are hidden on the phone before anything is sent to the AI, and fixed safety rules always override the AI. |

## Preconditions

1. The app is installed and the first-time walkthrough is completed.
2. Language and support level are chosen (a default is used if not set).
3. The phone is online. If not, see E1.

## Trigger

- The PWID taps the **Helper** tab or the shield button on the home screen, **or**
- The PWID taps **"Ask SafeBuddy about this"** on a Yellow or Red result from [UC-01](UC-01-check-unknown-caller.md) or [UC-03](UC-03-pause-and-check.md).

## Main Flow (Basic Path)

1. The app opens the chat with a greeting and a reminder: **"I am a computer helper, not a person. Do not type your NRIC, bank number, password or OTP."**
2. The app shows quick-tap buttons with pictures: **[Someone called me]** **[I got a message]** **[They want money]** **[They want my OTP]** **[They say they are police or bank]**.
3. The PWID taps **[They say they are police or bank]**, then types: *"Man say he is police, my bank account got problem, must transfer now to safe account."*
4. **On the phone**, the app hides private details (NRIC, long numbers, bank account numbers) before sending. The PWID sees a note if anything was hidden.
5. The app sends only the redacted text and the chosen language to the AI service, with fixed instructions: easy words, at most 3 short sentences, never say something is definitely safe, always end with a safe step.
6. The AI replies, for example: **"This sounds like a scam. Real police never ask you to move money to a 'safe account'. Hang up and do not transfer money."**
7. The app checks the reply against fixed safety rules (for example, it must not ask for details or tell the PWID to pay). If it passes, the app shows it with a traffic-light chip (🛑 Red) and a speaker button.
8. Under the reply, the app shows next-step buttons: **[Ask a safe person]** **[Call ScamShield 1799]** **[I am OK now]**.
9. The PWID taps **Ask a safe person**. [UC-02](UC-02-request-help.md) opens. Nothing is sent until the PWID confirms, and the supporter never sees the chat.

## Alternative Flows

- **A1 – Simple View:** quick-tap buttons only, no typing; replies are one sentence and read aloud automatically.
- **A2 – Read-aloud (any step):** headphones/volume reminder first, then the reply is read in the chosen language.
- **A3 – Save a helpful answer (Create):** the PWID taps **[Save this tip]** on a reply. Only the AI's tip and the topic are saved, never what the PWID typed.
- **A4 – View saved tips (Retrieve):** the PWID opens **My saved tips** to see and hear tips again, filtered by topic.
- **A5 – Update a saved tip (Update):** the PWID pins a tip to the top or adds a short reminder, for example "Ask Mum first".
- **A6 – Delete (Delete):** the PWID deletes one saved tip or clears all, and can clear the current chat at any time, after a confirmation tap.
- **A7 – Different language:** the PWID writes in 中文, Bahasa Melayu or தமிழ். The AI replies in the same language.
- **A8 – Emergency words:** if the PWID types words such as "already paid" or "gave my OTP", the app skips the AI and shows fixed steps straight away: call your bank to lock your account, call ScamShield 1799, tell a safe person.

## Exception Flows

- **E1 – Offline or AI service down:** "I can't think right now. Here are the safe steps." The app shows fixed rule-based answers for the quick-tap topics and the **Call 1799** button.
- **E2 – AI reply fails a safety rule (Step 7):** the reply is not shown. The app shows the fixed answer: "I am not sure. Stop and ask a safe person."
- **E3 – Off-topic or harmful request:** the AI gently brings the chat back: "I help with scam calls and messages. Is someone asking you for money or details?"
- **E4 – PWID typed private details:** they are hidden before sending (Step 4) and a reminder is shown: "I hid a private number. Never share it."

## Postconditions

- **Success:** the PWID gets a short, easy answer naming the warning signs and one safe next step, and private details never left the phone.
- **Failure / cancel:** the PWID still sees fixed safe steps and the 1799 button. Nothing is saved.

## Business and Privacy Rules

- **BR1:** NRIC, long numbers and bank account numbers are hidden on the phone before any text is sent to the AI (Doc #13 Minimise Sensitive Data in Chatbot Prompts).
- **BR2:** Quick-tap buttons are offered so the PWID rarely needs to type details (Doc #13).
- **BR3:** Chats are not stored on the server and are not used to build a profile. Only tips the PWID chooses to save are kept (Doc #6 No Silent Spying, Doc #15 Data Minimisation).
- **BR4:** The AI never says something is definitely safe, never asks for personal details and never tells the PWID to pay or click. Fixed rules check every reply (Doc #18 Traffic Light Risk Indicator).
- **BR5:** The chatbot always says it is a computer, not a person, and every reply ends with a safe next step.
- **BR6:** Supporters never see the chat. Get Help shares only the category (Doc #7 Redacted Details, Doc #10 Shared Visibility).
- **BR7:** Calls and help requests from the chat always need a confirmation tap (Doc #14 Intentional Escalation).
- **BR8:** Demo and pitch use fictional conversations only (Doc #16 Demo / Sample Data Only).

## Non-Functional Requirements

- Reply shown within 5 seconds, with a "thinking" animation; fixed answers appear instantly when offline.
- Replies of at most 3 short sentences in easy words, with icons and a traffic-light chip.
- Large quick-tap buttons, MINDS colours and fonts.
- English, 中文, Bahasa Melayu and தமிழ், with read-aloud.

## CRUD Mapping

| Operation | Implementation |
| --- | --- |
| Create | Save a tip from an AI reply (topic and tip text only) |
| Retrieve | My saved tips list, filtered by topic, with read-aloud |
| Update | Pin a tip or add a short reminder note |
| Delete | Delete one tip, clear all tips, or clear the current chat, after confirmation |

**Stored fields:** tip ID, PWID ID, topic, tip text (from the AI reply), pinned, optional note, date and time.

## UI Screens

1. Helper chat with greeting, reminder and quick-tap buttons
2. Typing box with "hidden private number" note
3. AI reply with traffic-light chip, speaker and next-step buttons
4. Emergency steps screen (A8)
5. Offline fixed answers (E1)
6. My saved tips: list, pin, note, delete

## Prototype note

The prototype's Helper tab is rule-based today: quick-tap topics, private numbers hidden on the phone, and a constant reminder. Connecting a real AI service is listed in the README as future work.
