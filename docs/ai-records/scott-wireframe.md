# AI Prompt-and-Refinement Record — SafeBuddy Wireframe

**Student:** Scott  
**Project:** WDP – Scam Protection App for MINDS (SafeBuddy)  
**AI tool:** ChatGPT with Figma and GitHub integrations  
**Record date:** 11 December 2026  
**Status:** Draft and refinement record documented; student self-check and two teammate reviews pending.

## 1. Purpose and initial AI prompt

The aim was to convert the group's existing SafeBuddy prototype into a low-fidelity Figma wireframe for persons with mild to moderate intellectual disabilities. The design needed simple navigation, readable instructions, protective scam checks and privacy-conscious help requests.

Initial prompt:
> Take from the WDP-project folder and turn the prototype into a wireframe in Figma

The AI used the existing project repository as a reference rather than designing an unrelated application.

## 2. AI-generated wireframe draft

The first AI draft consisted of 42 grayscale mobile wireframes covering onboarding, scam checking, safety checklist, help requests, safe people, Safety Helper, practice quiz, account settings and the supporter portal. It used editable text and shapes. The first package was importable into Figma but did not contain working prototype interactions.

The following is a text reconstruction of the initial draft's structure, not an original screenshot:

```text
+--------------------------------+
| Hi, Alex                       |
|           Scam call?           |
|         [Emergency help]       |
|      [Tap here instead]        |
| Stop. Hang up. Ask a safe person|
| Check something                |
| [Number] [Message] [Link]      |
| [Input field]                  |
| [Check]                        |
| [Quick help topics]            |
| [Helplines]                    |
| Home People Helper Learn Me    |
+--------------------------------+
```

- [Earlier wireframe iteration (Figma page)](https://www.figma.com/design/ypZAb7AZ33hNp6Rpd9SsRK?node-id=0-1) — contains later revisions of the original draft, not the untouched first version.
- [Updated wireframe and interactive prototype (Figma)](https://www.figma.com/design/ypZAb7AZ33hNp6Rpd9SsRK?node-id=16-3)

The first exported draft was delivered in the ChatGPT conversation as `SafeBuddy_Figma_Wireframes.zip`. The original export/preview is not attached to this repository record; the student should add the original draft screenshot or file if available and required by Section 2.8.

## 3. Prompt and refinement history

These are the student's actual refinement requests, with spelling retained where quoted. The AI implemented the changes; the rationale below explains the design intention rather than claiming that every change was independently made by hand.

| Stage | Student prompt | Change made by AI | Reason for change |
| --- | --- | --- | --- |
| 1 | “make it more low fidelity and use wireframe placeholders instead of buttons.” | Replaced styled controls, illustrations and decorative details with grayscale, outlined placeholders. | Keep attention on layout and user flow rather than visual polish. |
| 2 | “hello my wireframe has missing information from 14 and 15 and can you make it such as when you go to different pages in the app it shows which page you are on right now.” | Restored the checklist questions on screens 14 and 15 from the original project text and highlighted the active navigation tab. | Prevent missing instructions and help users recognise their current location. |
| 3 | “can you put the qestions on the empty spaces instead?” | Moved the checklist questions into the blank space above the Yes/No placeholders. | Improve readability and reduce visual clutter. |
| 4 | “why is this figma not reflected on my figma account?” | Rebuilt the earlier package as editable screens in the connected Figma file. | Make the design available directly in Figma for group review. |
| 5 | “can you turn this into like an "app" where we can press buttons and it shows the results do reflect this on my figma file” | Linked actions to simulated outcomes, including scam checks, branching checklist answers, help confirmations, quiz feedback and account/supporter screens. | Demonstrate the intended interaction flow rather than showing only static screens. |
| 6 | “this is my new use case now maintain the prototype but do add in my new use case to the new prototype make it proper pls thank you” | Integrated Personalised Safety & Accessibility Settings, including text size, Simple View, language, read-aloud, guidance level, preview, save, cancel and reset. | Support different literacy, cognitive and independence needs while retaining safety warnings. |
| 7 | “This is all the new updated use cases now make a prototype that reflects all of this and just make it look like the original one do also make it reflect on my figma file named "Safebuddy Wireframe 1"” | Created a separate updated-use-cases page in the previously connected SafeBuddy file. Combined Scott's accessibility settings with Kellie's UC-03, and integrated the updated UC-02, UC-04 and UC-05 flows. | Reflect the latest group requirements consistently while preserving the earlier design. The exact file named Safebuddy Wireframe 1 could not be located by title, so the known file was used instead. |

## 4. Final design and requirement mapping

The updated page contains 184 frames and 1,363 successfully created prototype connections, as reported by the Figma integration. The original 164-frame page was preserved.

| Use case | Wireframe coverage |
| --- | --- |
| UC-02 — Request Help from Trusted Supporter | Help type selection, supporter selection, explicit confirmation, redacted alert preview, status and urgent location-sharing demo. |
| UC-03 — Pause & Check with Personalised Support (includes Scott's accessibility settings) | Privacy note, message/link sample input, highlighted warning signs, Yes/No/Not sure questions, traffic-light results, official verification guidance, redacted history, accessibility and support settings. |
| UC-04 — Money Mule and Account Safety Guard | Screening questions, risk warning, refusal guidance, already-acted recovery guidance, guard record management. |
| UC-05 — Ask the Safety Helper | Privacy reminder, quick questions, simulated private-detail masking, short replies, safe next steps and opt-in chat-summary history. |

Additional existing features: number-check demonstration, onboarding, safe people, consent, learning practice, and supporter portal.

## 5. Self-check and limitations

### AI-assisted structural check (already performed)

- Figma reported 184 frames on the updated page and 1,363 successfully created connections; no reported connection errors in that construction call. Five same-page tab connections were skipped intentionally.
- The design uses low-fidelity grayscale placeholders and readable text, with colour and text labels for risk indicators.
- The earlier Figma page was preserved instead of being overwritten.
- The updated use cases were used as the design reference.

These checks establish that the frames and links were generated. They do **not** establish that every interaction works correctly in Present mode.

### Student self-check (Scott to complete)

Open the updated Figma prototype in Present mode and record the actual results below. Do not mark a check as passed until personally verified.

| Check | Result | Notes / fixes |
| --- | --- | --- |
| Main navigation, active tab indicators and back/home routes | Pending | |
| UC-02 help confirmation, cancellation and minimal sharing | Pending | |
| UC-03 message/link risk results, checklist and accessibility settings | Pending | |
| UC-04 guard assessment, refusal and recovery paths | Pending | |
| UC-05 privacy reminder, masking, reply and chat-history paths | Pending | |
| Text readability, consistent placeholders, and no clipped content | Pending | |
| Use-case alignment and ease of use for the target audience | Pending | |

**Known limitations:** This is a simulated Figma prototype, not a functioning application. Actual on-device detection, persistent settings/storage, read-aloud, chatbot requests, telephony and live location sharing are not implemented by the wireframe. The settings use predefined example states rather than arbitrary persistent combinations. The original draft attachment and exact named Figma destination still need verification. Full click-through and accessibility testing remain pending.

## 6. Peer review (two teammates required)

Both reviews must be completed by real teammates after inspecting the prototype. No peer feedback or approval has been invented by AI.

### Peer reviewer 1

- Name:
- Date:
- Screens/flows reviewed:
- Feedback (what works and what needs improvement):
- Suggested change:
- Action taken by Scott:
- Recheck / approval:

### Peer reviewer 2

- Name:
- Date:
- Screens/flows reviewed:
- Feedback (what works and what needs improvement):
- Suggested change:
- Action taken by Scott:
- Recheck / approval:

## 7. Final reflection

The AI accelerated the initial wireframe creation and prototype linking. The student's refinements focused on making the design genuinely low fidelity, restoring missing questions, making navigation predictable and aligning the interactions with the revised use cases. The student remains responsible for verifying the design, addressing peer feedback and checking the assignment brief before submission.

**Submission status:** Not complete until the student has recorded their own self-check, obtained two genuine teammate reviews, addressed feedback and attached any original draft evidence required by Section 2.8.
