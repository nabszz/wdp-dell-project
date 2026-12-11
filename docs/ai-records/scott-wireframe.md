# AI Prompt-and-Refinement Record — SafeBuddy Wireframe

**Student:** Scott  
**Project:** WDP – Scam Protection App for MINDS (SafeBuddy)  
**AI tool:** ChatGPT with Figma and GitHub integrations  
**Record date:** 11 December 2026  
**Status:** Five independent use cases documented; group reported successful earlier testing; revised-version recheck and peer confirmation pending.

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

| 8 | “no I need 5 use cases man...” and “Kellie's one is Suspicious messages and links and the phone number thingy...” followed by “yes now update all of them” | Corrected the latest Figma prototype to five standalone use cases, separated Scott's settings from Kellie's number/message/link checks, corrected overseas-number risk and explicit check saving, and grouped frames into five use-case sections. | Align with the latest supplied use case PDF (7) and Guidebook v2.5 Section 2.8. |

## 4. Final design and requirement mapping

The revised Figma page contains 210 frames and 1,579 visible connections, structurally checked with no missing destination frames. Five named use-case sections plus shared screens; one integrated Home starting flow. The original 164-frame page is preserved.

| Use case | Wireframe coverage |
| --- | --- |
| UC-01 — Personalised Safety & Accessibility Settings (Scott) | Text size, Simple View, read-aloud, language, guidance, preview, save, retrieve, update and reset. |
| UC-02 — Request Help from Trusted Supporter | Help type selection, supporter selection, explicit confirmation, redacted alert preview, status and urgent location-sharing demo. |
| UC-03 — Check a Suspicious Call, Message or Link (Kellie) | Number/message/link, privacy notice, known/unknown/overseas number risk, warning signs, checklist, traffic-light results, official verification, explicit save and masked history. |
| UC-04 — Money Mule and Account Safety Guard | Screening questions, risk warning, refusal guidance, already-acted recovery guidance, guard record management. |
| UC-05 — Ask the Safety Helper | Privacy reminder, quick questions, simulated private-detail masking, short replies, safe next steps and opt-in chat-summary history. |

Additional existing features: number-check demonstration, onboarding, safe people, consent, learning practice, and supporter portal.

## 5. Self-check and limitations

### AI-assisted structural check (already performed)

- Earlier version: 184 frames and 1,363 connections created. Revised version: 210 frames and 1,579 visible connections with no missing destination frames. Structural verification is not the same as a manual usability test.
- The design uses low-fidelity grayscale placeholders and readable text, with colour and text labels for risk indicators.
- The earlier Figma page was preserved instead of being overwritten.
- The updated use cases were used as the design reference.

These checks establish that the frames and links were generated. They do **not** establish that every interaction works correctly in Present mode.

### Student self-check

Scott reported that the group completed testing of the earlier prototype and that the outcome was good. Overall earlier group testing: reported successful. The revised five-use-case version was changed after that report, so individual test results and rechecks below remain pending until verified.

| Check | Result | Notes / fixes |
| --- | --- | --- |
| Main navigation, active tab indicators and back/home routes | Pending | |
| UC-02 help confirmation, cancellation and minimal sharing | Pending | |
| UC-01 accessibility preferences, preview/save and reset | Pending revised-version recheck | |
| UC-03 number/message/link results, checklist and explicit saving | Pending revised-version recheck | |
| UC-04 guard assessment, refusal and recovery paths | Pending | |
| UC-05 privacy reminder, masking, reply and chat-history paths | Pending | |
| Text readability, consistent placeholders, and no clipped content | Pending | |
| Use-case alignment and ease of use for the target audience | Pending | |

**Known limitations:** This is a simulated Figma prototype, not a functioning application. Actual on-device detection, persistent settings/storage, read-aloud, chatbot requests, telephony and live location sharing are not implemented by the wireframe. The settings use predefined example states rather than arbitrary persistent combinations. The original draft attachment and exact named Figma destination still need verification. Earlier group testing was reported successful; specific test annotations and revised-version verification remain pending.

## 6. Peer review — proposed reviewers, confirmation pending

Guidebook v2.5 Sections 2.6 and 2.8 require documented critical evaluation and peer-review annotations. Exactly two teammates are specified for Week 13 system design; the group also plans two reviewers for Week 9 wireframes. Figma comments were checked on 11 December 2026: no comments were returned by the connector. Scott reported earlier group testing was good, but named reviewer feedback/approval is not independently evidenced. The following are AI-assisted review prompts and observations for the proposed reviewers to verify, amend or reject. They are NOT statements made or approved by them.

### Proposed reviewer 1 — Kellie (UC-03)

- Status: Awaiting Kellie's own review/confirmation; date pending.
- Screens: [Accessibility & Support](https://www.figma.com/design/ypZAb7AZ33hNp6Rpd9SsRK?node-id=16-2300), [Pause & Check](https://www.figma.com/design/ypZAb7AZ33hNp6Rpd9SsRK?node-id=16-1023), [Overseas number warning](https://www.figma.com/design/ypZAb7AZ33hNp6Rpd9SsRK?node-id=25-33).
- AI draft observation: UC-01 and UC-03 now have separate named sections. Number, message and link checking is grouped under UC-03. The overseas-number example has a Red warning, and results provide explicit save actions.
- Review prompt: Check that Simple View and larger text remain understandable and do not suppress safety warnings. Try an unknown number and an overseas number; confirm that an unknown number cannot become Green and that records are saved only on an explicit Save action.
- Suggested issue to check: Confirm settings previews represent the chosen preference, rather than a generic combined demo.
- Actual feedback, changes requested, action taken and approval: Kellie to fill in after review.

### Proposed reviewer 2 — Praga (UC-02)

- Status: Awaiting Praga's own review/confirmation; date pending.
- Screens: [Get Help](https://www.figma.com/design/ypZAb7AZ33hNp6Rpd9SsRK?node-id=16-226), [Ask for help](https://www.figma.com/design/ypZAb7AZ33hNp6Rpd9SsRK?node-id=25-479), [Confirmation](https://www.figma.com/design/ypZAb7AZ33hNp6Rpd9SsRK?node-id=25-547), [Redacted alert](https://www.figma.com/design/ypZAb7AZ33hNp6Rpd9SsRK?node-id=25-578).
- AI draft observation: The help flow contains confirmation, cancellation and a redacted alert preview. A new route from UC-03 leads to a generic alert rather than disclosing checked content.
- Review prompt: Walk through confirmation and cancellation, check that the supporter receives only minimal details, and verify that accessibility preferences are not shown to supporters.
- Suggested issue to check: Verify the help route is reachable and understandable from Simple View and that no alert is simulated before confirmation.
- Actual feedback, changes requested, action taken and approval: Praga to fill in after review.

Reviewer annotations can be added directly in Figma or recorded here with the reviewed frame link. No approval has been claimed.

## 7. AI disclosure

ChatGPT assisted with wireframe generation, Figma connections, structural verification and drafting this Markdown record, including proposed review prompts. Scott supplied refinement instructions and use-case documents and reported group testing. Scott and reviewers must verify and annotate actual outcomes. Attach original AI draft and revised evidence side by side. Reference: Project Guidebook AY2026 S2 v2.5, Sections 2.6, 2.8 and Week 9 rubric (p. 7).

## 8. Final reflection

The AI accelerated the initial wireframe creation and prototype linking. The student's refinements focused on making the design genuinely low fidelity, restoring missing questions, making navigation predictable and aligning the interactions with the revised use cases. The student remains responsible for verifying the design, addressing peer feedback and checking the assignment brief before submission.

**Submission status:** Not complete until the student has recorded their own self-check, obtained two genuine teammate reviews, addressed feedback and attached any original draft evidence required by Section 2.8.


## 9. Regression audit and targeted corrections (11 December 2026)

After Scott requested a further check and correction of the identified issues, ChatGPT audited the existing Figma page and added matching saved-setting, review and Home demonstration states for Small, Large, Simple View, read-aloud, Chinese, Malay, Tamil and Extra Guidance. The Safety Helper now links to the distress response from normal and Simple View. Guard-record deletion now shows the remaining record or an empty list, depending on the selected action. Six superseded history-preference demo screens are retained in an archive section outside the active flow. The editing-canvas section overlap was corrected without replacing the existing design.

**Post-change structural audit:** 233 active screens, 6 archived screens (239 total), 1,768 active navigation connections and 649 visible action placeholders. The structural audit found all 233 active screens reachable from Home, no broken destinations, no disconnected visible action placeholders, and no out-of-frame text or overlapping action placeholders.

The new preference and guard-record outcomes are predefined Figma demo states, not persistent application data. A single selected preference is shown in the corresponding saved-settings and Home demonstration; unrelated routes can return to the baseline sample. The revised routes require manual Present-mode testing; no additional student or peer test result is claimed.
