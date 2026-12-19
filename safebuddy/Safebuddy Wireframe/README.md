# SafeBuddy Wireframe — Current submission and archived revisions

## Latest version — use-case flow completion and layout QA updated 19 December 2026

**[Open the Current 84-Screen Desktop Wireframe Package](Current%20Desktop%20%282026-12-16%29/README.md)**

The current package includes the editable [Figma wireframe](https://www.figma.com/design/CUVOLTRzUBU8coh6dVxUGp?node-id=5-2), an [offline clickable HTML prototype](Current%20Desktop%20%282026-12-16%29/Wireframe.html), [all 84 screen links](Current%20Desktop%20%282026-12-16%29/Screen_Index.csv), [use-case preview images](Current%20Desktop%20%282026-12-16%29/Previews/README.md), and the [design prompts](Current%20Desktop%20%282026-12-16%29/Prompts/README.md). UC-01 accessibility settings and the combined UC-03 Pause & Check journey are included.

**19 December use-case flow completion:** UC-04 (Nabila) and UC-05 (Yu Heng) expanded with branching guidance and example CRUD states, consent previews, corrected Home/sidebar navigation, and reassigned OTP/Practice Bank screens. The Figma file and offline HTML are now 84 screens. [Flow completion changes](Current%20Desktop%20%282026-12-16%29/Review_Changes_2026-12-19_Flow_Completion.md) · [AI prompt](Current%20Desktop%20%282026-12-16%29/Prompts/07_Use_Case_Flow_Completion.md).

**19 December layout QA:** Eight overlap and spacing findings were corrected on nine existing screens in Figma and the current clickable HTML export. The three affected section previews and saved-settings confirmation were refreshed. [Layout QA changes](Current%20Desktop%20%282026-12-16%29/Review_Changes_2026-12-19.md) · [AI prompt](Current%20Desktop%20%282026-12-16%29/Prompts/06_Layout_QA_Corrections.md). The current Figma link is unchanged.

**18 December review:** Photo/avatar circles and illustration placeholders now use an X, and the seven use-case previews, offline HTML, and [AI prompt log](Current%20Desktop%20%282026-12-16%29/Prompts/05_Peer_Review_Image_Placeholders.md) reflect the change. The updated Figma remains at its existing file key; use the current direct link above rather than archived prototype links.

**Archive note:** The historical information below describes a *different, older* 150-state/partially imported package (and its compact variation). It is deliberately preserved for reference, not the current 84-screen Figma submission.

---

# SafeBuddy Wireframe — website-aligned low-fidelity revision

**Source implementation:** https://larp4ever.pythonanywhere.com/  
**Figma revision (partially imported):** https://www.figma.com/design/ypZAb7AZ33hNp6Rpd9SsRK?node-id=466-2  
**Landing frame:** https://www.figma.com/design/ypZAb7AZ33hNp6Rpd9SsRK?node-id=467-5

## Status

The live public website and public demo account were reviewed, and the repository's current routes, templates and risk-check logic were inspected. The new wireframe uses grayscale, editable frames, easy-read labels, large controls, and the same public site / desktop app navigation. The former wireframes were preserved.

**Figma editing limit:** 14 of the 150 planned screens/states were created in the Figma file before the Starter plan editing quota was exhausted. Prototype connections have not yet been written to that revision. The complete prepared wireframe is included here as a local HTML prototype and a Figma development plugin source. Do not treat the current Figma page as a fully linked prototype until the complete import has been run and tested.

## Files

- `Wireframe.html`: standalone, clickable website-aligned low-fidelity prototype. Download the file, then open it in a browser (GitHub's file viewer shows source, not the running website). The screen selector lets reviewers reach each planned state. No live data or transactions are performed.
- `Screen_Index.csv`: all 150 planned screens/states, grouped by use case, with the actual Figma node URL for the 14 created screens.
- `SafeBuddy_Prototype.url`: opens the partial Figma revision.
- `Figma Import/code.js`: prepared Figma desktop development plugin for the complete revision; creates a separate page, editable grayscale layers and prototype links. **Not yet run in Figma.**
- `Figma Import/manifest.example.json`: example manifest settings (Figma assigns the development plugin ID).

## Navigation

Public website → Sign in / Make an account → Choose language → First-time guide → Home.  
Application navigation: **Home | People | Helper | Learn | Me**. The public navigation includes How it helps, Data, Values and Partners. Desktop-style sidebar and mobile-style bottom tabs are represented.

| Area | Prototype scope |
| --- | --- |
| Shared | Public website, login, registration, language choice, guide, dashboard |
| Scott – accessibility and settings | Me, language, text size, auto-read, account profile, Simple / Standard View, sharing |
| Praga – trusted support | Local safe people, request preview, help status, supporter invitations, help history |
| Kellie – checks | Number/message/link inputs, known/unknown/overseas/error and warning states, checklist, official verification, saved checks |
| Nabila – money and account safety | Cat Ranger money and OTP guidance, job and bank/payment practice |
| Yu Heng – helper | Cat Ranger guided topics, typed example, fallback |
| Learning and administration | A-C-T, five scam practice topics, quiz, supporter portal, lesson management, admin layout |

The live site did not expose the earlier standalone money-mule guard page, location tracking, or chat history used in the previous design. The new version maps those project needs to features that are actually present, rather than adding unsupported functionality.

## Finish the Figma import

1. Open the existing SafeBuddy Figma file in the Figma desktop application.
2. Open **Menu → Plugins → Development → New plugin**. Create a Figma Design plugin and select a local folder.
3. Replace the generated plugin's `code.js` with the provided `Figma Import/code.js`. Keep the manifest ID generated by Figma; the example manifest shows the required main file and document access settings. No external network access is needed.
4. Run the development plugin in the SafeBuddy design file. It creates a new page named **SafeBuddy · Website-aligned wireframes (complete import)**, without modifying prior pages.
5. Select the public landing frame and choose Present. Test the five main tabs, app settings, check branches, help requests, quiz and supporter portal. Inspect any link errors reported by the plugin. Update the Figma URL in this folder to the complete page after verifying it.

The import source has been prepared and checked for internal destination references; it has not been executed in the desktop Figma editor, so the final edit and prototype links still require verification.

## Prototype limitations

Examples are fictional. The wireframe demonstrates navigation and state transitions, not live authentication, text translation, speech, phone calls, alerts, AI, persistent account changes, or accurate quiz scoring. Interactive sample controls are intentionally simulated. Public site data visualisations are placeholders; the original CSV is linked from the prototype. No real account or record is changed.
