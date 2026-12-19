# SafeBuddy — Use case ownership and routes (19 December 2026)

The 84-frame desktop wireframe uses a shared Home dashboard and sidebar. See [Screen_Index.csv](Screen_Index.csv) for every editable Figma frame.

| Section | Frames | Owner |
|---|---:|---|
| 00 — SHARED — Website, Onboarding & Home | 10 | Shared |
| UC-01 — SCOTT — Personalised Safety & Accessibility Settings | 10 | Scott |
| UC-02 — PRAGA — Trusted Supporter & Help | 7 | Praga |
| UC-03 — KELLIE — Pause & Check (including Scott's earlier caller check) | 12 | Kellie |
| UC-04 — NABILA — Money Mule & Account Safety | 25 | Nabila |
| UC-05 — YU HENG — Cat Ranger Safety Helper | 16 | Yu Heng |
| SHARED — Learning & Scam Quiz | 4 | Shared |

## UC-01 — Scott

Home → Settings → Accessibility & Support → edit draft → Preview → Save → saved summary; optional Simple View and reset confirmation. Personalisation stays in UC-01.

## UC-02 — Praga

Home → Safe People → Add Person or Ask for Help → choose trusted person → consent preview → Help Sent. UC-04 refusal and recovery connect to separate support consent previews in this section. Help requests contain a short alert only; no private messages are automatically shared.

## UC-03 — Kellie

Home → Pause & Check privacy → check a number, message or link → result → checklist/next steps, ask for help or save/check history. OTP Warning is now grouped here; Message Result also links to the Guard flow.

## UC-04 — Nabila (Money Mule Guard)

```mermaid
flowchart TD
  H["Home: Someone wants my bank account or money help"] --> G[Guard introduction]
  G --> Q[Four yes/no questions or two in Simple View]
  Q -->|No warning signs| C[Stay careful]
  Q -->|Yes| R[RED: Say no]
  R --> A{Did you already do it?}
  A -->|No, not yet| N[How to say no]
  N -->|Optional| L[Read aloud / copy example]
  N --> S[Ask safe person: consent in UC-02]
  S --> T[Help sent]
  N --> F[Save guard record / reassurance]
  T --> F
  A -->|Yes, I did| B[Contact bank]
  B --> P[Tell police]
  P --> U[Get support]
  U --> V[If police talk to you]
  V --> F
  F --> M[My Guard Records]
  G --> M
  M --> E[Edit status / note]
  E --> M
  M --> D[Confirm delete]
  D --> X[Empty records]
```

Questions cover bank/card access, money transfers, Singpass/SIM, or gifts/payment. “My Guard Records” simulates Create, Retrieve, Update, and Delete, using one example record. Saved Simple View can route to the shorter question sequence. Read aloud/copy/call controls depict demonstration states, not real device actions.

## UC-05 — Yu Heng (Cat Ranger Safety Helper)

Home → privacy notice → guided chat / Simple View → quick questions or masked example text → sample risk reply → Pause & Check / trusted help / another question → close → opt in to save summary or leave without saving. There is a no-connection fallback, call confirmation, and Chat History list, edit-summary, delete/empty flow. Only sample summaries, not private credentials or full conversations, are represented.

## Shared learning

Learn → Practice Bank or Quiz → Quiz Complete. Practice Bank belongs to shared learning, not Nabila's guard flow.

## Prototype boundary

This is a low-fidelity design. Figma interactions demonstrate navigation, example variables and decisions; the HTML export mirrors them in a browser. No backend, bank action, actual call, private-data transmission, live AI or website deployment is implied.
