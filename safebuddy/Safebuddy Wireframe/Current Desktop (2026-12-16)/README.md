# SafeBuddy — Current Desktop Wireframe (created 16 December; layout and flow QA update 19 December 2026)

This is the **current 84-screen, desktop-first, low-fidelity SafeBuddy wireframe**, organised by individual project use cases. It is separate from the older 150-state and 33-screen prototype packages in the parent folder; those earlier packages have been preserved.

## Open the current deliverables

- **Editable Figma wireframe and clickable prototype (current URL):** https://www.figma.com/design/CUVOLTRzUBU8coh6dVxUGp?node-id=5-2
- **Offline browser preview:** [Wireframe.html](Wireframe.html) — download and open locally. This is exported from the current 84-screen Figma document, including text, controls, gray-box layouts, navigation and a **demonstration** of saved accessibility preferences.
- **Every screen and Figma node:** [Screen_Index.csv](Screen_Index.csv).
- **Section contact sheets:** [Previews](Previews/README.md).
- **Prompts used to build, reorganise and test it:** [Prompts](Prompts/README.md).
- **Verification checklist:** [QA_Checklist.md](QA_Checklist.md).
- **Use-case navigation and ownership:** [Use_Case_Flows.md](Use_Case_Flows.md).

## Use-case flow completion — 19 December 2026

Based on the supplied frame review and the current group use-case document, we expanded the Figma prototype from 42 to 84 frames without deleting earlier frame IDs. UC-04 Nabila now has 25 screens (including question progress, Simple View, refusal and recovery branches, consent, confirmation and CRUD states); UC-05 Yu Heng now has 16 (privacy, guided questions, example replies, masking, fallback, saving and chat history CRUD). UC-02 includes two Guard-to-support handoffs and a help-request preview. OTP Warning belongs to UC-03; Practice Bank belongs to Shared Learning. The accessible Home label is “Someone wants my bank account or money help”. Persistent sidebar controls were checked and repaired across the app. The low-fidelity grayscale layout remains unchanged in style.

See [flow completion change log](Review_Changes_2026-12-19_Flow_Completion.md) and [AI prompt](Prompts/07_Use_Case_Flow_Completion.md). All saved records, chats, speech, copy, calls and help notifications in this prototype are simulated; a real implementation/deployment is outside this wireframe revision.

## Layout QA update — 19 December 2026

All eight layout findings from the review screenshots were corrected across nine existing Figma screens: Sign In, Sign Up, Language Setup, Check Message, Number/Message/Link Result, Accessibility Preview and Accessibility Saved. The revised low-fidelity layouts use consistent button clearance, inset input hints and aligned summary cards. The Figma file and navigation node IDs remain unchanged; the current HTML snapshot and affected contact sheets were refreshed.

See [19 December layout QA change log](Review_Changes_2026-12-19.md) and [AI prompt](Prompts/06_Layout_QA_Corrections.md). The 18 December placeholder improvements remain intact.

## Peer-review update — 18 December 2026

The latest peer feedback requested **an X inside profile picture circles and other image placeholders** so reviewers immediately recognise the screens as a low-fidelity wireframe.

- Added **19 visible X marks** to avatar/photo/illustration placeholders (including safe-person profiles, Home profile, Cat Ranger, onboarding, website illustrations and practice-image placeholders).
- Preserved the SOS button: it remains a functional circle labelled SOS, **not an image**.
- Used **✓** for 2 success-state circles and **!** for 3 risk indicators rather than confusing success/warning UI with image placeholders.
- Refreshed the [offline clickable wireframe](Wireframe.html), [visual previews](Previews/README.md) and [AI prompt log](Prompts/05_Peer_Review_Image_Placeholders.md).
- Verified all **42 frames**, **7 sections** and 9 representative Figma navigation routes after the edits.
- The Figma file was edited **in place**, so its file key is unchanged. The current direct URL is [here](https://www.figma.com/design/CUVOLTRzUBU8coh6dVxUGp?node-id=5-2); older archival Figma links refer to historical versions, not this submission.

See [18 December review change log](Review_Changes_2026-12-18.md).

## Current sections

| Section | Screen count | Owner and scope |
| --- | ---: | --- |
| Shared — Website, onboarding & Home | 10 | Public landing, account entry, first-time setup, home dashboard |
| UC-01 — Settings & Accessibility | 10 | Scott: settings, preferences, preview, save, reset, profile |
| UC-02 — Trusted Supporter & Help | 7 | Praga: safe people, add person, ask for help, consent previews, confirmation |
| UC-03 — Pause & Check | 12 | Kellie: numbers, messages, links, results, checklist, history, OTP warning; includes Scott's earlier caller-check path |
| UC-04 — Money Mule Guard | 25 | Nabila: questions, recommendation, refusal, recovery, Guard Records CRUD |
| UC-05 — Cat Ranger | 16 | Yu Heng: privacy, guided chat, fallback, consent, chat history CRUD |
| Shared — Learning & Quiz | 4 | Learning, practice bank, quiz, completed quiz |

**Total: 84 frames, 7 Figma sections.**

## Settings behaviour

The **website app** source is in `safebuddy/static/js/app.js` and `safebuddy/static/css/styles.css` in this repository. UC-01 has editable Text Size (Small / Medium / Large), Simple View (Off / On), Read-aloud (Off / On), Language (English / 中文 / Melayu / தமிழ்) and Guidance (Standard / Extra). The preview is a draft until Save Settings is pressed. The app saves settings to browser storage under a per-account/guest key, shows a saved-settings summary, reloads saved values when Settings is reopened, and asks before resetting to defaults. The read-aloud preview requests confirmation before using the device's speaker; available voices vary.

The **Figma prototype** has interactive variables for the five draft and saved preferences. Choosing options, previewing, saving and resetting updates the summary while the prototype presentation is active. Figma is not a production website and does not guarantee preference persistence between independent presentation sessions.

The **offline HTML file** has its own simplified local-storage demonstration, separate from the real application. It simulates navigation and preferences; no real check, account transaction, telephone call or support message is sent.

## What has been checked

The website's JavaScript syntax and settings workflow were checked using an isolated mocked-browser test: draft remains unsaved, all five preferences save, language and size apply, summary updates, reopened settings reflect saved values, reset requires confirmation, and restart reads persisted values. Some live-browser behaviours remain unverified. Figma's essential links and save/reset variable actions were checked inside the editor.

**Deployment caveat:** Committing source to GitHub does **not** automatically verify or deploy the running PythonAnywhere website at https://larp4ever.pythonanywhere.com/. Reload/redeploy there as needed and manually test on mobile and desktop.

## Editing and submission

Use the **Figma link** to edit the actual screens. For a repository copy that can be opened without Figma, use `Wireframe.html`. If you change Figma later, this snapshot does not update by itself: create a new export and update the version/date in this folder.

References for the intended use cases: `docs/use-cases/UseCase_Scott.md`, `docs/use-cases/UseCase_Kellie.md` and `docs/use-cases/README.md`.
