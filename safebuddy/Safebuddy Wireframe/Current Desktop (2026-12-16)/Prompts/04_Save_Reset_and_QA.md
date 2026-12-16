# Functional prompt — Save, reopen, apply and reset settings

Implement and test the following acceptance flow in the **website application** and provide a faithful, clickable **Figma simulation**:

1. Start in Settings. The Accessibility card displays the five saved preferences.
2. Open Accessibility & Support. Draft controls start at the **saved** values.
3. Change multiple controls. Preview reflects the draft but global settings remain unchanged.
4. Press Save Settings. Persist size, Simple View, read-aloud, language and guidance locally under the appropriate account/guest storage key.
5. Update the visible confirmation and current settings summary. After leaving and reopening Settings, show the saved choices, not defaults.
6. Apply the saved text size and selected language to the rest of the app. Simple View should simplify the interface and reduce checklist questions; extra guidance should add safety reminders. Read-aloud should use the chosen language and provide a first-use privacy reminder.
7. Reset to Default first asks for confirmation. Cancel preserves saved choices. Confirm restores Small / Off / Off / English / Standard.
8. If local storage fails, do not claim that Save or Reset succeeded.
9. Verify keyboard navigation, readable labels, no orphan prototype links, desktop/mobile width and privacy-safe demonstration data.
10. Distinguish prototype simulations from working backend features. A repository commit alone does not deploy to PythonAnywhere.

**Prototype limitation:** Figma interactive variables persist during a preview session, not guaranteed between separate sessions. The browser-based offline HTML has its own local persistence to demonstrate the user experience. The live website needs separate deployment and end-to-end testing.
