# Prototype features and use cases

This maps the prototype's five features to the team's individual use cases, which are in [use-cases/](use-cases/README.md).

**People (fictional):** Alex is a working adult with mild ID who uses a phone alone. Sam is Alex's sibling and a trusted supporter.

## A. Safety checks

**Use case:** [UC-03](use-cases/UC-03-pause-and-check.md) (Kellie) · **User:** Alex

1. Alex gets a call from an unknown number and types it into "Check something".
2. The phone checks it and shows ⏸️ "Be careful" with one next step.
3. Alex answers 3 yes/no questions, or asks for help.
4. If Alex presses Save, only the last 2 digits and the result are stored.
5. Later, Alex searches "My checks", adds a note, or deletes it.

**Invalid input:** letters in a number, an empty box, or a note with private numbers shows a short message and nothing is saved.

## B. Trusted supporters and consent

**Owner:** _to fill in_ · **User:** Alex, then Sam

1. Alex adds Sam and picks the topics: calls and links.
2. Alex gives Sam the invite code. It works once and lasts 7 days.
3. Sam sees what will be shared, then accepts or declines.
4. Alex can change topics, pause Sam, or remove Sam at any time.

**Rule:** a change takes effect at once. Sam no longer sees alerts Alex stopped sharing.

## C. Help requests and alerts

**Use case:** [UC-02](use-cases/UC-02-request-help.md) (Praga) · **User:** Alex, then Sam

1. Alex holds the big button, or taps "Tap here instead".
2. Alex sees the exact text that will be shared, picks Sam and confirms.
3. The screen shows Sending, then Sent or Not sent. It only says Sent after the server saved it.
4. Sam sees a notice, opens the alert and presses "I am helping".
5. Alex sees that someone is helping, or presses "I am OK", which closes the alert.

**If it fails:** Alex is told it was not sent, and is offered ScamShield 1799.

## D. Profile and support level

**Use case:** [UC-01](use-cases/UC-01-personalised-settings.md) (Scott) · **User:** Alex

1. Alex makes an account and picks Simple View or Standard View.
2. Simple View hides the extra cards on Home.
3. Alex can set sharing to on, paused or off.
4. Alex can delete the account after typing the password.

## E. Learning content

**Owner:** _to fill in_ · **User:** Sam, then Alex

1. Sam writes a short practice lesson with the answer and the reason.
2. Alex sees it in the "Scam or Safe?" quiz, because Alex accepted Sam as a supporter.
3. Sam can search, edit or delete the lesson.

**Rule:** PWIDs never see lessons from people they did not choose.

## How far the prototype goes

- **[UC-01 Personalised Settings](use-cases/UC-01-personalised-settings.md) (Scott):** 3 text sizes, 4 languages, read-aloud and Simple View are built. The separate "Accessibility & Support" screen with a preview, guidance levels and "Reset to Default" is not built yet.
- **[UC-04 Money Mule Guard](use-cases/UC-04-money-mule-guard.md) (Nabila):** not built yet. It would add a home card, the yes/no mule questions, a "How to say no" card and "My guard records".
- **[UC-05 Ask the Safety Helper](use-cases/UC-05-safety-helper-chatbot.md) (Yu Heng):** the Helper tab and Cat Ranger (bottom right) are the rule-based version, with quick-tap topics and private numbers hidden on the phone. The AI service, "Save this chat?" and Chat History are not built yet.
