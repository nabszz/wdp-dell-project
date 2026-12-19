# Review response — use-case flow completion (19 December 2026)

**Source:** the user's pasted prototype review and the current group use-case document. [Current Figma](https://www.figma.com/design/CUVOLTRzUBU8coh6dVxUGp?node-id=5-2).

| Review finding | Change made |
|---|---|
| UC-04 only had three frames | Expanded Money Mule Guard to 25 frames including four question states, two Simple View question states, risk outcomes, did-you-already-do-it split, refusal actions, bank/police/support recovery and legal guidance. |
| Missing Guard Records CRUD | Added save confirmation, list, edit status/note, delete confirmation and empty records. Sample variables demonstrate a record being created, read, updated and removed. |
| OTP belongs in Pause & Check | Moved existing OTP Warning to UC-03. |
| Practice Bank belongs to shared learning | Moved existing Practice Bank to Shared Learning. |
| Home wording too technical | Changed card to “Someone wants my bank account or money help”; Home and Message Result link to Guard. |
| Sidebar Home not working | Audited 75 app frames and repaired 40 missing sidebar controls; verified 740 non-self button/label links. |
| UC-05 only had one frame | Expanded to 16 frames with privacy, guided chat, Simple View, masked example input, sample response, offline fallback, call confirmation, opt-in save and history CRUD. |
| Consent before asking a safe person | Added three UC-02 preview states and connected handoffs; existing support buttons now route to consent. |

42 original frame IDs remain. 42 new frames were added. Total: **84 screens in seven sections**. The existing Figma key and entry point are unchanged. Retained grayscale presentation and existing layout QA fixes; both expanded sections use grouped, accessible desktop controls.

The prototype uses a single sample Guard Record and Chat History summary (example status and note choices); it does not send messages or data, place calls, actually play speech or copy text, run AI, or modify the deployed SafeBuddy site. The risk cards use textual RED/AMBER indicators in grayscale to preserve the requested low-fidelity design. See [full navigation](Use_Case_Flows.md), [screen inventory](Screen_Index.csv) and [QA checklist](QA_Checklist.md).
