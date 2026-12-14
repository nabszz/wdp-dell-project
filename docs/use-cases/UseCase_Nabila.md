# UC-04: Money Mule and Account Safety Guard

**Author:** Nabila  
**Project:** WDP – Scam Protection App for MINDS (PWIDs)

## 1. Use Case Details

| Field | Details |
| --- | --- |
| **Use Case ID** | UC-04 |
| **Use Case Name** | Money Mule and Account Safety Guard ("Say No, Stay Safe") |
| **Primary Actor** | Person with Intellectual Disability (PWID; mild–moderate, age 13–60+) |
| **Secondary Actors** | • Trusted supporter (upon user initiation via UC-02)    • Bank, Police, and ScamShield hotlines (requires explicit user confirmation before connecting) |
| **Business Needs Addressed** | • BN1: Protective friction at high-risk interactions    • BN2: Accessible, non-judgmental risk communication    • BN3: Simplified assistance requests    • BN4: User privacy and personal agency |
| **Description** | Scammers frequently target PWIDs to act as money mules—coercing or tricking them into sharing bank accounts, transferring illicit funds, or relinquishing Singpass credentials and SIM cards. Under Singapore law, involvement in money mule activity carries legal liability, even if the individual was deceived. This feature detects potential mule solicitations, provides accessible warnings about legal risks, empowers PWIDs to decline safely, and guides them step-by-step through account locking and support escalation if an incident has already occurred. |

## 2. Rationale & Context

1. **Targeted Vulnerability:** The MINDS problem scope highlights that PWIDs entering the criminal justice system are often exploited as money mules.
2. **Subtle Solicitation:** Mule requests frequently mimic legitimate job offers or acts of goodwill (e.g., "Receive $500 and keep a $50 fee"), causing conventional scam filters to miss them.
3. **Severe Legal Consequences:** Unlike direct financial theft, money mule activities expose PWIDs to criminal prosecution. The application provides early intervention while avoiding alarming or accusatory language.

## 3. Legal Context & Key Considerations

*Core User Message: "Do not let anyone use your bank account, Singpass, or SIM card. Do not transfer money for others. Doing so may break the law, even if you were tricked."*

**Regulatory and Statutory References (To be verified prior to presentation):**
1. **Statutory Offences:** Under the 2024 amendments to the Computer Misuse Act and the Corruption, Drug Trafficking and Other Serious Crimes Act, relinquishing Singpass credentials or handling funds recklessly/negligently constitutes a criminal offence.
2. **Enforcement Focus:** Singapore Police Force (SPF) advisories actively target the unauthorized sale or transfer of local SIM cards and banking credentials.
3. **Support Frameworks:** MINDS assists PWIDs involved in legal investigations via Community Forensic Services and the Appropriate Adult Scheme (AAS), providing trained accompaniment during police interviews.

*Note: The application provides preventive safety guidance only and does not constitute formal legal advice.*

## 4. Preconditions & Triggers

### 4.1 Preconditions

1. The application is installed and initial onboarding is completed.
2. Language preferences and support levels are configured (or defaulting to system standard).

### 4.2 Triggers

1. **Direct Manual Initiation:** The user selects "Someone wants my bank account or money help" on the home dashboard, OR
2. **Automated Detection Escalation:** The message analysis module (UC-03) detects money mule keywords (e.g., "receive money", "use your account", "commission", "Singpass", "SIM card") and prompts the user with "[Is someone asking to use your account?]".

## 5. Flow of Events

### 5.1 Main F2

1. **Initial Assessment Screen:** The system displays a reassuring header ("Someone wants your account or money help? Let's check together.") alongside a clear visual stop icon.
2. **Step-by-Step Screening:** The application presents single-question screens featuring prominent Yes/No controls and illustrative iconography:
   - "Did someone ask to **use your bank account** or card?"
   - "Did someone ask you to **receive money and send it to someone else**?"
   - "Did someone ask for your **Singpass** login or **SIM card**?"
   - "Did they promise you **money or a gift** for helping?"
3. **Risk Detection: **The user selects **Yes** to receiving and transferring funds on behalf of another person.
4. **High-Risk Alert (Red Light):** The application outputs a high-visibility alert card with easy-read messaging:
   - 🛑 "Say no."
   - 🏦 "This can be against the law, even if you were tricked."
   - 🤝 "Real friends and real jobs never ask for this."
5. **Status Verification: **The system prompts: "Did you already do it?" with options [**No, not yet**] and [**Yes, I did**].
6. **Pre-Incident Response Selection: **The user selects **No, not yet**.
7. **Refusal Guidance:** The system provides a "How to say no" template containing a standardized refusal message ("No. I do not lend my bank account."). Features include text-to-speech audio playback and copy-to-clipboard functionality.
8. **Actionable Next Steps: **The system presents option buttons: [**Tell a safe person**], [**Call ScamShield 1799**], and [**Done**].
9. **Supporter Escalation: **The user selects **Tell a safe person**. The system initiates UC-02, transmitting a privacy-filtered alert ("Alex was asked to help with money and wants to talk.") only after user confirmation.
10. **Guard Record Logging:** The application logs an anonymized entry recording the request type (account/money/Singpass/SIM/reward), timestamp, and status ("Said no"). Personal data, contacts, and financial amounts are excluded.
11. **Positive Reinforcement:** The screen displays a concluding validation message: "You did the right thing. Saying no keeps you safe."

### 5.2 Alternative Flows

#### A1: Incident Already Occurred ("Yes, I did")

1. **Non-Judgmental Reassurance:** The application presents supportive language ("You are not in trouble for asking. Let's make it safe now.") without harsh alert sounds or punitive symbols.
2. **Guided Remediation Sequence:** The system walks the user through sequential action cards requiring explicit tap confirmations:
   - 🏦 **Bank Contact:** "Call your bank to lock your account." (Displays pre-saved hotline or card-back instructions).
   - 👮 **Police Contact:** "Tell the police." (Provides single-tap dialing for Police Hotline 1800 255 0000 or physical station visit guidance).
   - 🤝 **Support Outreach:** "Get support." (Option to notify a supporter via UC-02 or contact MINDS directly).
3. **Legal Support Information:** An informational card ("If the police talk to you") explains right-to-accompaniment rights and links to Appropriate Adult Scheme details.
4. **Logging:** The system logs the entry with status "Already done – getting help".

#### A2: Simplified Interface Mode

1. For users configured with high support needs, the flow reduces to two core queries (banking account usage and fund transfer requests) using visual-only buttons and automatic text-to-speech audio narration.

#### A3: Negative Risk Assessment ("No" to All Questions)

1. The system displays an Amber precautionary reminder ("Good. Never let anyone use your bank account, Singpass, or SIM card."). No record is saved unless explicitly requested.

#### A4: Audio Accessibility Read-Aloud

1. At any stage, the user can activate screen narration. A prompt checks volume level/headphones before reading text in the user's selected language.

#### A5: Record Status Update

1. Within "My Guard Records", the user updates incident progression ("Said no" → "Told someone" → "Reported to bank / police") or attaches brief notes (e.g., "Told Mum on Sunday").

#### A6: Record Retrieval

1. The user reviews logged guard records displaying date, request classification, and current status, with filtering capabilities.

#### A7: Record Deletion

1. The user permanently removes individual entries or clears all records following a confirmation step.

### 5.3 Exception Handling

1. **E1 – Sensitive Data Input Detected (A5):** If note entries contain sensitive values (e.g., bank account numbers, NRIC, passwords, OTPs), saving is suppressed with a warning: "Do not save bank numbers, NRIC, passwords or OTPs here."
2. **E2 – Telephony Failure:** If direct dialing fails, the system displays: "The call did not start. Ask a safe person to call with you." and retains the phone number on screen.
3. **E3 – Unauthenticated Session:** Guidance and outbound hotline access remain functional, but local logging is disabled: "Sign in to keep a record."

## 6. Postconditions

1. **Successful Execution:** The PWID understands the risks of credential/account sharing, receives actionable guidance to refuse or escalate, and an anonymized record is stored.
2. **Cancellation / Incomplete Flow:** The session terminates without data storage or external communication.

## 7. Business & Privacy Rules

1. **BR1 (On-Device Processing):** Risk analysis executes entirely on-device; raw message content is never transmitted externally (Doc #5).
2. **BR2 (Data Minimization):** Stored logs contain only high-level request types and statuses. PII, financial amounts, credentials, and raw text are strictly excluded (Doc #15).
3. **BR3 (Supportive Communication Tone):** UI copy avoids accusatory language, focusing entirely on objective risks and protective actions (Doc #18).
4. **BR4 (Explicit Escalation):** No notifications or phone calls are placed without explicit confirmation from the user (Doc #14).
5. **BR5 (Privacy Masking):** Supporters receive high-level category notifications without specific context or sensitive records (Doc #7, Doc #10).
6. **BR6 (Legal Disclaimer):** Guidance is purely informative and explicitly stated as non-legal counsel.
7. **BR7 (Synthetic Test Data):** Demonstrations use fictional entities and sample requests exclusively (Doc #16).

## 8. Non-Functional Requirements

1. **Cognitive Design:** Each view presents a single visual concept, minimal iconography, and at most two concise sentences.
2. **Accessibility Standards:** Features large touch targets, high-contrast text, and visual themes aligned with MINDS brand guidelines.
3. **Localization:** Supports English, Chinese (中文), Malay (Bahasa Melayu), and Tamil (தமிழ்) with integrated voice narration.
4. **Offline Availability:** Operates completely offline, excluding active telephony links.

## 9. Data Mapping & Persistence

| Operation | Implementation Details |
| --- | --- |
| **Create** | Persists an anonymized guard record (category, timestamp, status) upon assessment completion. |
| **Retrieve** | Displays historical guard records within "My Guard Records", with status-based filtering. |
| **Update** | Modifies record status ("Said no" / "Told someone" / "Reported") or appends optional user notes. |
| **Delete** | Removes single or all stored records upon explicit user confirmation. |

**Data Schema:** *Record ID, PWID ID, Request Category (Account / Money / Singpass / SIM / Reward), Status, Optional Note, Timestamp.*

## 10. UI & Screen Mapping

1. Home Dashboard Card: "Someone wants my bank account or money help"
2. Screening Assessment Screens (Illustrated Yes/No interfaces)
3. High-Risk Warning Card ("Say No")
4. Status Check Verification ("Did you already do it?")
5. Refusal Support Template ("How to say no" with audio narration & clipboard controls)
6. Immediate Remediation Flow ("Let's make it safe now": Bank, Police, Support)
7. Legal Rights Guidance Card ("If the police talk to you")
8. My Guard Records Management (List, Detail, Status Editing, Deletion)

## AI Prompt Reviews

### First AI Prompt

I'm making a low-fidelity wireframe for my use case (UC-04 Money Mule and Account Safety Guard) for our scam protection app for PWIDs with MINDS. Please make the screens in this order:

1. Home screen with a card "Someone wants my bank account or money help". The flow can also start from a message check that finds money mule words, with a button [Is someone asking to use your account?].
2. Start screen: "Someone wants your account or money help? Let's check together." with a stop icon.
3. Question screens, one question per screen, with a picture and big Yes / No buttons:
   - "Did someone ask to use your bank account or card?"
   - "Did someone ask you to receive money and send it to someone else?"
   - "Did someone ask for your Singpass login or SIM card?"
   - "Did they promise you money or a gift for helping?"
4. If they answer Yes, show a red alert card: "Say no." "This can be against the law, even if you were tricked." "Real friends and real jobs never ask for this."
5. Ask "Did you already do it?" with [No, not yet] and [Yes, I did].
6. If No, not yet: show a "How to say no" template ("No. I do not lend my bank account.") with read-aloud and copy buttons, then [Tell a safe person] [Call ScamShield 1799] [Done].
7. If Yes, I did: show "You are not in trouble for asking. Let's make it safe now." and action cards to call the bank to lock the account, tell the police (1800 255 0000) and get support. Add a card "If the police talk to you" that explains the Appropriate Adult Scheme.
8. Tell a safe person only sends a privacy-filtered alert ("Alex was asked to help with money and wants to talk.") after the PWID confirms.
9. Save a masked guard record (request type, date, status). Don't save bank numbers, NRIC, passwords or OTPs.
10. End screen: "You did the right thing. Saying no keeps you safe."
11. My Guard Records screen where the PWID can view, filter, update the status of, or delete records.

### Reviews

**Praga:**

If I tap "Yes, I did", the bank, police and support cards all appear together, so I don't know which one to do first or whether I've finished a step. Showing one step at a time with a Done tick would help me feel less overwhelmed.

**Kellie:**

The flow is confusing. Where do all those questions lead to?

### Refined AI Prompt

Can you update my wireframe based on my group's feedback? The main problems were that users couldn't tell how many questions were left, there were too many buttons after the alert, and it wasn't clear what the safe person would see or whether things were sent and saved. Keep it simple for PWIDs: one idea per screen, at most two short sentences, big buttons and high-contrast text.

**Changes:**

1. **Start screen:** Keep "Let's check together." with the stop icon, but add a short line that tells them what happens next: "4 quick questions, then we tell you what to do." and a [Start] button.
2. **Question screens:** Add a progress bar ("Question 1 of 4"), a picture, big [Yes] and [No] buttons and a small [Back] link. Don't put any other buttons on these screens. Questions stay the same:
   - "Did someone ask to use your bank account or card?"
   - "Did someone ask you to receive money and send it to someone else?"
   - "Did someone ask for your Singpass login or SIM card?"
   - "Did they promise you money or a gift for helping?"
3. **Simple View:** Only ask the first two questions, with pictures only and read-aloud turned on.
4. If any answer is Yes, show the red "Say no" card ("This can be against the law, even if you were tricked. Real friends and real jobs never ask for this."). If all answers are No, show an amber reminder and end the flow.
5. "Did you already do it?" [No, not yet] [Yes, I did] stays the same.
6. **No, not yet:** Show "How to say no" ("No. I do not lend my bank account.") with [Play] and [Copy]. After that, only show two main buttons, [Tell a safe person] and [Done], and make [Call ScamShield 1799] a smaller link.
7. **Yes, I did:** Show "You are not in trouble. Let's make it safe now." Show one step card at a time, each with a [Done] tick: call your bank to lock your account, tell the police (1800 255 0000), get support from a safe person or MINDS. Keep the "If the police talk to you" card about the Appropriate Adult Scheme.
8. **Tell a safe person:** Before sending, show a preview of exactly what the supporter will see ("Alex was asked to help with money and wants to talk.") and what is not shared (messages, amounts, bank details), with [Send] and [Cancel]. After sending, confirm "Sent to Mum. She will contact you."
9. After saving the masked guard record (request type, date, status like "Said no"), confirm "Saved to My Guard Records". Still no bank numbers, NRIC, passwords or OTPs.
10. **End screen:** "You did the right thing. Saying no keeps you safe." with [Back to home].
11. **My Guard Records:** A list with date, type and status. The PWID can open a record, change its status ("Said no" → "Told someone" → "Reported"), add a short note, or delete it after confirming.
