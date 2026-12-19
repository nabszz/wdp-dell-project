# SafeBuddy — layout QA corrections (19 December 2026)

The eight review findings were applied to the **existing 42-screen desktop Figma wireframe**. This is a spacing-only revision: the low-fidelity grayscale style, all screen IDs, navigation links and accessibility preference interactions are preserved.

| Review finding | Correction | Verified |
| --- | --- | --- |
| 1. UC-03 Check a Message | Keep the full message input; move Check to y=519 and Back to Home to y=601. Both buttons are unobstructed with 20 px between them and 18 px below the second button. | Pass |
| 2. Shared Sign In | Move the complete form down 24 px; keep both subtitle lines. The first label begins 17 px after the last subtitle. | Pass |
| 3. Shared Sign Up | Same 24 px form shift and 17 px subtitle clearance; extend card by 18 px for bottom clearance. | Pass |
| 4. Shared Choose your language | Move the four language buttons (including their text and hit targets) down 24 px. The subtitle ends 16 px above the first button. | Pass |
| 5. Both account forms | Add 16 px horizontal inset to all six input hints and vertically center each in its 53 px field. | Pass |
| 6. UC-03 Number, Message and Link results | Extend each Risk Result card by 15 px, giving the action row 18 px bottom clearance. The next card starts 18 px after the risk card ends. | Pass |
| 7. UC-01 Accessibility Saved | Extend the saved-preferences card by 15 px to leave 18 px beneath Guidance. | Pass |
| 8. UC-01 Accessibility Preview | Align the summary panel to the action-button column (x=455, width=741), start it 18 px after Cancel, and move its text as a group. | Pass |

## Verification

- 55 existing Figma layers adjusted; no new frames or replacement screens.
- Rendered and visually inspected all nine affected frames.
- Checked each edited layer's prototype reaction data before and after; all unchanged.
- Updated all 55 corresponding elements in the 42-screen clickable HTML snapshot. Screen IDs, counts, navigation destinations, and existing preference-state logic are preserved. JavaScript syntax check passed.
- Refreshed the three affected section contact sheets and the detailed saved-settings preview directly from the edited Figma file.

## Current deliverables

- [Editable Figma wireframe](https://www.figma.com/design/CUVOLTRzUBU8coh6dVxUGp?node-id=5-2) (same file and node IDs)
- [Offline clickable prototype](Wireframe.html)
- [Section previews](Previews/README.md)
- [Review prompt](Prompts/06_Layout_QA_Corrections.md)

This is a wireframe correction; the production PythonAnywhere site is not changed or deployed by it. The complete interactive prototype was not replayed end-to-end during this spacing-only revision.
