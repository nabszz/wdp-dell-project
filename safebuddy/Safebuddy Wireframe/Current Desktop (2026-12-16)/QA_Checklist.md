# Verification checklist — 16 December 2026

## Website application (source: `safebuddy/static/js/app.js`)

| Acceptance check | Status |
| --- | --- |
| Settings opens Accessibility & Support | Implemented |
| Edit draft without applying changes | Passed in isolated JavaScript test |
| Preview size and draft language | Passed in isolated JavaScript test |
| Save all five preference values | Passed in isolated JavaScript test |
| Apply saved language and size to document | Passed in isolated JavaScript test |
| Display current saved values | Passed in isolated JavaScript test |
| Reopen Settings and confirm selected preferences | Passed in isolated JavaScript test |
| Reset asks for confirmation | Passed in isolated JavaScript test |
| Cancel reset keeps values | Passed in isolated JavaScript test |
| Reset confirmed restores all defaults | Passed in isolated JavaScript test |
| Reload restores persisted preferences | Passed in isolated JavaScript test |
| Handle storage error without falsely claiming success | Implemented; full browser test still needed |
| Read-aloud privacy confirmation | Implemented; browser speech voices still need device testing |
| Fallback/translation quality for all languages | Requires native-speaker and device review |
| Live PythonAnywhere deployment | **Not verified** |

## Figma wireframe

- 42 existing desktop screens grouped into 7 Figma sections; original node IDs preserved.
- Key cross-use-case prototype navigation checked, including Settings → Accessibility and Pause & Check → Checklist.
- All 13 accessibility option choices set draft variables; both Save actions copy 5 draft variables into 5 saved variables.
- The Reset confirmation sets all 10 saved/draft variables to defaults; opening Accessibility from Settings syncs saved values into the draft.
- Settings, preview and saved-confirmation text binds to the corresponding prototype variables.
- **Figma limitations:** These are visual state interactions rather than a live website, and prototype variable state need not persist across fresh presentation sessions.

## Manual test in a real browser (remaining)

- [ ] Open the deployed website on a desktop browser.
- [ ] Navigate to Settings → Accessibility & Support.
- [ ] Choose Large, Simple View On, Read-aloud On, another language, Extra Guidance.
- [ ] Check that Preview changes while the live interface has not changed.
- [ ] Save, return to Home, then reopen Settings; confirm all five preferences and visual effects.
- [ ] Refresh the page and repeat; confirm persisted values.
- [ ] Test the first read-aloud privacy reminder and available local voices.
- [ ] Test Cancel and Reset confirmation.
- [ ] Repeat with browser storage disabled, then on a phone layout.
- [ ] Verify live hosting has the most recent GitHub source and restart/reload as needed.

## Peer-review update — image and avatar placeholders (18 December 2026)

- [x] Mark 19 decorative image/avatar/illustration placeholders with visible, centred **X** symbols.
- [x] Keep the Home SOS control as an operational round button rather than marking it as an image.
- [x] Distinguish state indicators: **✓** for help sent and quiz completed; **!** for three check-risk results.
- [x] Inspect the public landing, How It Helps, Home, Safe People and Money Mule screens visually after editing.
- [x] Preserve all **42** existing screens in **7** Figma sections.
- [x] Re-check **9** cross-use-case Figma prototype routes (all passed).
- [x] Sync the updated 24 markers into the repository HTML wireframe; JavaScript syntax verified.
- [x] Refresh seven use-case contact sheets and two detailed placeholder examples.
- [x] Update AI prompts, current Figma URL and GitHub review notes.
- [ ] Re-test live hosting if the wireframe is later implemented as website UI. This revision does not change the production application’s avatar components.

## Layout QA — 19 December 2026

- [x] Check a Message: 20 px between Check and Back to Home; both fully visible.
- [x] Sign In and Sign Up: forms below subtitles; six input hints inset 16 px and vertically centered.
- [x] Language Setup: 16 px from subtitle to first language button.
- [x] All three check results: 18 px below action row.
- [x] Saved settings: 18 px clearance after Guidance.
- [x] Draft summary: aligned with action column; 18 px from Cancel.
- [x] Rendered and inspected all nine affected Figma screens; all 55 edited layers retained their original reaction data.
- [x] Synced 55 changed elements to current offline HTML; 42 screens, seven sections, element counts and link destinations unchanged; JavaScript syntax passed.
- [x] Updated affected section contact sheets and saved confirmation image.
- [ ] Full interactive presentation replay and live website deployment are outside this layout-only revision.


## 19 December — use-case flow completion

| Check | Result |
|---|---|
| Section ownership and existing frame IDs | 84 frames in 7 sections; 42 existing IDs retained; OTP moved to UC-03, Practice Bank to Shared Learning |
| UC-04 paths and Guard Records | 25 frames: questions, short mode, risk/refusal/recovery, safe-person consent, sample CRUD |
| UC-05 helper and history | 16 frames: privacy, guided replies, masking, fallback, safe exit and sample CRUD |
| UC-02 consent | 3 additional preview frames |
| Prototype link readback | 678 new button/label sources read back successfully; conditional and variable actions included |
| Sidebar audit | 740 non-self rectangle/label controls across 75 app screens; 40 repaired; no remaining reported issues; 8 support selection/send controls routed to consent preview |
| New frame bounds | All exported new/modified frame elements within 1440 × 1000; updated section contact sheets inspected |
| GitHub HTML | 84 unique screen IDs; all static/conditional destinations resolve; JavaScript syntax parsed; settings local storage and sample guard/chat session state |

The checks above validate Figma structure, configured interactions and export references. They are not a substitute for a full manual presentation click-through, device accessibility test, or a live production test. Read-aloud, copy, calls, notifications and example CRUD remain simulations.
