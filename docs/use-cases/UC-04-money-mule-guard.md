# UC-04 Money Mule and Account Safety Guard

**Author:** Nabila
**Project:** WDP – Scam Protection App for MINDS (PWIDs)

## Use case details

| Field | Details |
| --- | --- |
| **Use Case ID** | UC-04 |
| **Use Case Name** | Money Mule and Account Safety Guard ("Say No, Stay Safe") |
| **Primary Actor** | PWID (Person with Intellectual Disability, mild–moderate, age 13–60+) |
| **Secondary Actors** | Trusted supporter (only if the PWID chooses to tell them, via [UC-02](UC-02-request-help.md)); bank, Police and ScamShield hotlines (only after a confirmation tap) |
| **Business Needs Addressed** | BN1 – Protective friction at risky moments; BN2 – Simple, non-judgemental risk messages; BN3 – Easy help requests; BN4 – Privacy and agency |
| **Description** | Scammers do not only steal from PWIDs. They also trick them into becoming **money mules**: letting someone use their bank account, passing on money for a "friend" or "boss", or giving away their Singpass or SIM card. In Singapore this can be a crime even when the person was tricked. The app spots these requests, explains in easy words that it can be against the law, helps the PWID say no, and if it already happened, guides them calmly to lock their account and get the right support. |

## Why this matters

- The MINDS problem statement lists PWIDs in the criminal justice system and notes they *"can be tricked into acting as money mules"*.
- Mule requests often look like kindness or a job ("Just receive $500 for me and keep $50"), so a normal scam check may miss them.
- Unlike other scams, the PWID could face police action, not only lose money. The app's job is to stop it early, without scaring or blaming them.

## Legal background (for the team to confirm)

In easy words for the app: *"Do not let anyone use your bank account, Singpass or SIM card. Do not pass on money for people. It can be against the law, even if you were tricked."*

Points to check with the lecturer or an official source before the pitch:

- Amendments to the Computer Misuse Act and the Corruption, Drug Trafficking and Other Serious Crimes (Confiscation of Benefits) Act, in force since February 2024, made it an offence to hand over Singpass login details and to deal with money rashly or negligently when it may come from crime.
- Giving away or selling a local SIM card or bank account to others for scams is targeted by Singapore Police Force anti-scam advisories.
- MINDS supports persons with ID who meet the police through **Community Forensic Services** and the **Appropriate Adult Scheme**, where a trained adult supports the person during police interviews.

The app gives general safety information only, not legal advice.

## Preconditions

1. The app is installed and the first-time walkthrough is completed.
2. Language and support level are chosen (a default is used if not set).

## Trigger

- The PWID taps the **"Someone wants my bank account or money help"** card on the home screen, **or**
- A message check ([UC-03](UC-03-pause-and-check.md)) finds mule words, such as "receive money for me", "use your account", "commission", "Singpass", "SIM card", and the result offers **[Is someone asking to use your account?]**.

## Main Flow (Basic Path)

1. The app shows a calm screen: **"Someone wants your account or money help? Let's check together."** with a picture of a hand saying stop.
2. The app asks one question per screen with large Yes / No buttons and a picture:
   - "Did someone ask to **use your bank account** or card?"
   - "Did someone ask you to **receive money and send it to someone else**?"
   - "Did someone ask for your **Singpass** login or **SIM card**?"
   - "Did they promise you **money or a gift** for helping?"
3. The PWID answers **Yes** to "receive money and send it to someone else".
4. The app shows a **Red** light with an easy-read card:
   - 🛑 **"Say no."**
   - 🏦 **"This can be against the law, even if you were tricked."**
   - 🤝 **"Real friends and real jobs never ask for this."**
5. The app asks: **"Did you already do it?"** [No, not yet] [Yes, I did]
6. The PWID taps **No, not yet**.
7. The app shows a **"How to say no"** card with one short line to say or send: *"No. I do not lend my bank account."* The PWID can tap to hear it, or copy it.
8. The app offers next steps: **[Tell a safe person]** **[Call ScamShield 1799]** **[Done]**.
9. The PWID taps **Tell a safe person**. [UC-02](UC-02-request-help.md) opens, and the supporter sees only *"Alex was asked to help with money and wants to talk."* Nothing is sent until the PWID confirms.
10. The app saves a **guard record**: which kind of request (account, money, Singpass, SIM, reward), the date and the status "Said no". No names, numbers or amounts are saved.
11. The app shows: **"You did the right thing. Saying no keeps you safe."**

## Alternative Flows

**A1 – "Yes, I did" (Step 5)**
1. The app stays calm: **"You are not in trouble for asking. Let's make it safe now."** No red X and no alarm sound.
2. It shows three steps, one per screen, each with a confirmation tap before any call:
   - 🏦 **"Call your bank to lock your account."** The PWID's saved bank hotline is shown, or the number on the back of their card.
   - 👮 **"Tell the police."** [Call Police hotline 1800 255 0000] or "Go to a police station with a safe person."
   - 🤝 **"Get support."** Tell a safe person (UC-02), or call MINDS.
3. An **"If the police talk to you"** card explains in easy words: "You can ask for a safe adult to be with you. MINDS can help." It links to information about the Appropriate Adult Scheme.
4. The record is saved with status "Already done – getting help".

**A2 – Simple View (support level)**
- Only two questions ("Did someone ask to use your bank account?" and "Did someone ask you to pass on money?"), with picture-only buttons, and the screen is read aloud automatically.

**A3 – All answers No (Step 3)**
- **Amber**: "Good. Never let anyone use your bank account, Singpass or SIM card." Nothing is saved unless the PWID taps Save.

**A4 – Read-aloud (any step)**
- Headphones/volume reminder first, then the screen is read aloud in the chosen language.

**A5 – Update status (Update)**
- In My guard records, the PWID changes the status ("Said no" → "Told someone" → "Reported to bank / police") or adds a short note, for example "Told Mum on Sunday".

**A6 – View records (Retrieve)**
- The PWID sees a list of guard records with the date, kind of request and status, and can filter by status.

**A7 – Delete (Delete)**
- The PWID deletes one record or all records after a confirmation tap.

## Exception Flows

- **E1 – Note looks like private details (A5):** if a note contains a bank account number, NRIC, OTP or password, the app does not save it: "Do not save bank numbers, NRIC, passwords or OTPs here."
- **E2 – Call cannot be placed:** "The call did not start. Ask a safe person to call with you." The number stays on screen.
- **E3 – Not signed in:** the guidance and calls still work, but records are not saved: "Sign in to keep a record."

## Postconditions

- **Success:** the PWID understands, in easy words, that lending their account or passing on money can be against the law. They know how to say no or what to do next, and a minimal record is saved.
- **Failure / cancel:** nothing is saved or sent.

## Business and Privacy Rules

- **BR1:** The check runs on the phone. Message text is never uploaded (Doc #5 Local / On-Device Check First).
- **BR2:** Only kinds of request and statuses are stored. Never names, phone numbers, bank account numbers, amounts, Singpass details or message text (Doc #15 Data Minimisation).
- **BR3:** Wording never blames or threatens the PWID. It says what can happen and what to do, not "you committed a crime" (Doc #18 Traffic Light Risk Indicator).
- **BR4:** Nothing reaches a supporter, bank or the police unless the PWID taps to confirm (Doc #14 Intentional Escalation).
- **BR5:** Supporters see only the category, never details or records (Doc #7 Redacted Details, Doc #10 Shared Visibility).
- **BR6:** The app gives general safety information, not legal advice, and says so on the "If the police talk to you" card.
- **BR7:** Demo and pitch use fictional people and requests only (Doc #16 Demo / Sample Data Only).

## Non-Functional Requirements

- Each screen has one idea, one picture and at most two short sentences.
- Large buttons and text, MINDS colours and fonts.
- English, 中文, Bahasa Melayu and தமிழ், with read-aloud.
- Works offline, except for calls.

## CRUD Mapping

| Operation | Implementation |
| --- | --- |
| Create | Save a guard record after the questions (kind of request, date, status) |
| Retrieve | My guard records list, filtered by status, and the detail of one record |
| Update | Change the status (Said no / Told someone / Reported) or add a short note |
| Delete | Delete one record, or all records after confirmation |

**Stored fields:** record ID, PWID ID, kinds of request (account / money / Singpass / SIM / reward), status, optional note, date and time.

## UI Screens

1. Home card: "Someone wants my bank account or money help"
2. Yes/No question screens with pictures
3. Red "Say no" easy-read card
4. "Did you already do it?" choice
5. "How to say no" card with read-aloud and copy
6. "Let's make it safe now" steps: bank, police, support
7. "If the police talk to you" card
8. My guard records: list, detail, update status, delete
