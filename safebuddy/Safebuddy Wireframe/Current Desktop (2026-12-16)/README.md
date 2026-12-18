# SafeBuddy — Current Desktop Wireframe (created 16 December; peer-review update 18 December 2026)

This is the **current 42-screen, desktop-first, low-fidelity SafeBuddy wireframe**, organised by individual project use cases. It is separate from the older 150-state and 33-screen prototype packages in the parent folder; those earlier packages have been preserved.

## Open the current deliverables

- **Editable Figma wireframe and clickable prototype (current URL):** https://www.figma.com/design/CUVOLTRzUBU8coh6dVxUGp?node-id=5-2
- **Offline browser preview:** [Wireframe.html](Wireframe.html) — download and open locally. This is exported from the existing 42-screen Figma document, including text, controls, gray-box layouts, navigation and a **demonstration** of saved accessibility preferences.
- **PDF of the wireframe (19 December 2026):** [SafeBuddy_Wireframe.pdf](SafeBuddy_Wireframe.pdf) — cover page with a linked contents list, then one page per screen (42 screens) captured from the current Figma prototype. Each page links back to its screen in Figma.
- **Every screen and Figma node:** [Screen_Index.csv](Screen_Index.csv).
- **Section contact sheets:** [Previews](Previews/README.md).
- **Prompts used to build, reorganise and test it:** [Prompts](Prompts/README.md).
- **Verification checklist:** [QA_Checklist.md](QA_Checklist.md).
- **Use-case navigation and ownership:** [Use_Case_Flows.md](Use_Case_Flows.md).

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
| UC-02 — Trusted Supporter & Help | 4 | Praga: safe people, add person, ask for help, confirmation |
| UC-03 — Pause & Check | 11 | Kellie: numbers, messages, links, results, checklist, history; includes Scott's earlier caller-check path |
| UC-04 — Money Mule | 3 | Nabila: money-mule warnings, OTP warnings, bank safety practice |
| UC-05 — Cat Ranger | 1 | Yu Heng: guided scam-safety chat helper |
| Shared — Learning & Quiz | 3 | Learning, practice questions, completed quiz |

**Total: 42 frames, 7 Figma sections.**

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
