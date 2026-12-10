# Business needs

From the team's "dell project wdp" Google Doc. SafeBuddy protects persons with intellectual disability (PWIDs) served by MINDS from scams before harm happens. Deepfake voices, fake sites and phishing now look real, so the app steps in at the risky moment instead of relying on the user to spot the danger, as tools like ScamShield do.

| ID | Business need | Use cases | Where it is in the prototype |
| --- | --- | --- | --- |
| **BN1** | **Protective friction at risky moments.** Pause the PWID with a simple yes/no check before they answer, click, share details or pay. | [UC-03](use-cases/UC-03-pause-and-check.md), [UC-04 Practice](use-cases/UC-04-scam-practice-mode.md), [UC-04 Helper](use-cases/UC-04-safety-helper-chatbot.md), [UC-05](use-cases/UC-05-learn-and-practise.md) | Number / Message / Link check on Home; yes/no safety checklist that can raise the light to red; "Stop. Hang up. Ask a safe person." rule; 3-second hold on the help button; Scam Practice Mode rehearses the pause before it is needed |
| **BN2** | **Simple, non-judgemental risk messages.** Traffic-light colour, icon and short plain words, with read-aloud and several languages. Never blame the user. | [UC-03](use-cases/UC-03-pause-and-check.md), [UC-04 Practice](use-cases/UC-04-scam-practice-mode.md), [UC-04 Helper](use-cases/UC-04-safety-helper-chatbot.md), [UC-05](use-cases/UC-05-learn-and-practise.md) | Green / amber / red result with icon and one plain sentence; warning signs listed in plain words; speaker button on every important line; English, 中文, Bahasa Melayu, தமிழ்; practice feedback is calm, with no red X and no "wrong" |
| **BN3** | **Easy help requests and consented alerts to trusted supporters.** One tap to a chosen supporter or the scam hotline, with a confirmation tap. | [UC-02](use-cases/UC-02-request-help.md), [UC-04 Helper](use-cases/UC-04-safety-helper-chatbot.md) | Ask for help: preview of exactly what is shared, choose who, confirm, then send; ScamShield 1799 always one confirm away; "No message was sent" on cancel; 1799 prompt if no one replies in 10 minutes; supporter portal with alerts |
| **BN4** | **Privacy and agency for the PWID.** No silent logging, no location tracking, checks on the device first, minimum details in alerts, consent the PWID can pause or withdraw. | [UC-02](use-cases/UC-02-request-help.md), [UC-03](use-cases/UC-03-pause-and-check.md), [UC-04 Helper](use-cases/UC-04-safety-helper-chatbot.md), [UC-05](use-cases/UC-05-learn-and-practise.md) | Checks run on the phone and only a masked value is saved, and only when the PWID taps Save; alerts carry a category, not content; per-supporter permissions; sharing on / paused / off; practice stars stay on the phone |
| **BN5** | **Support for different independence levels.** Ages 13–60+, mild to moderate ID: adjustable text, Simple View, first-time walkthrough, adjustable supporter involvement. | [UC-03](use-cases/UC-03-pause-and-check.md), [UC-04 Practice](use-cases/UC-04-scam-practice-mode.md), [UC-04 Helper](use-cases/UC-04-safety-helper-chatbot.md), [UC-05](use-cases/UC-05-learn-and-practise.md) | Three text sizes; Simple View (fewer cards, two choices in practice); first-run guide; auto read-aloud; support level and supporter permissions set by the PWID |

Use cases: [UC-02](use-cases/UC-02-request-help.md) Request Help (Praga), [UC-03](use-cases/UC-03-pause-and-check.md) Pause & Check (Kellie), [UC-04](use-cases/UC-04-scam-practice-mode.md) Scam Practice Mode (Nabila), [UC-04](use-cases/UC-04-safety-helper-chatbot.md) Ask the Safety Helper (Yu Heng), [UC-05](use-cases/UC-05-learn-and-practise.md) Learn & Practise (Scott).

## Wider goals

The doc's first draft also listed goals that the five needs above serve:

- **Reduce caregiver burden:** supporters are told only when the PWID asks, so they don't have to watch all the time.
- **Promote digital inclusion:** PWIDs can use calls, messages and online services with more confidence.
- **Accommodate diverse cognitive abilities:** covered by BN5.
- **Ensure data privacy and user autonomy:** covered by BN4.
