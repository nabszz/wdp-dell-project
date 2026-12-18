# AI prompt — Peer-review image placeholders (18 December 2026)

## Peer feedback received

A collaborator reviewed the wireframe and said:

> “i js checked the wireframe looks fine to me but maybe some profiles like the circle just put an x or if there's any images just put an x to show that its a wireframe”

The revision request was to apply these changes to the current Figma wireframe, reflect them in GitHub, and update the Figma URL and AI prompts.

## Design implementation prompt (reusable)

> In the existing 42-screen, grayscale, desktop SafeBuddy Figma wireframe, make all **decorative avatar/photo and illustrative image placeholders clearly recognisable** by placing a dark, centred **X** inside the gray circles or gray image rectangles. Keep each X an editable text layer above the original neutral placeholder shape. Do not make it look like a finished photograph, brand logo or production icon. Do not change typography, text, navigation, routing, screen hierarchy, button coordinates or use-case ownership. Use a restrained monochrome style with clear visual separation.
>
> **Exclude functional round controls** such as the central SOS/hold button and form input fields. Where a circle represents an application **state**, use a meaningful symbol rather than an image X: ✓ for successful completion and ! for risk warning. Retain all prototype navigation destinations and interactive settings variables.
>
> Check the full shared website / onboarding, UC-02 Trusted Supporter, UC-03 Pause & Check, UC-04 Money Mule, UC-05 Cat Ranger and shared learning sections. Validate that all X marks are centred and that the 42-screen, 7-section layout remains readable.
>
> Export the corrected Figma geometries to the repository’s existing `safebuddy/Safebuddy Wireframe/Current Desktop (2026-12-16)/Wireframe.html` file. Refresh section contact-sheet PNGs, update current Figma deep links, preserve archived revisions, and document the peer-feedback prompt in the Prompts folder.

## Result recorded

- **19 image/avatar/illustration placeholders:** centred `X` overlays.
- **2 successful-completion indicators:** ✓ (Help Sent and Quiz Complete).
- **3 risk-state indicators:** ! (Number Result, Message Result, Link Result).
- **SOS control:** left untouched.
- **Figma:** [current editable prototype](https://www.figma.com/design/CUVOLTRzUBU8coh6dVxUGp?node-id=5-2), modified in place (no new file key).
- **Repository:** `safebuddy/Safebuddy Wireframe/Current Desktop (2026-12-16)` preserves this updated version.
- **Validation:** 42 screens, seven labelled use-case sections and nine sampled prototype routes confirmed.

## AI usage disclosure

ChatGPT helped interpret the peer feedback, classify decorative versus functional circles, apply Figma layer edits, synchronise the offline HTML geometry, regenerate preview images, and document the review. This prompt log records user-supplied directions and an implementation prompt; it does **not** reproduce hidden internal reasoning. Human review remains recommended before coursework submission.
