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
