# Five use cases — integrated SafeBuddy prototype

Reference: latest `dell project wdp (7).pdf`, Guidebook v2.5. [Integrated Figma prototype](https://www.figma.com/proto/ypZAb7AZ33hNp6Rpd9SsRK?node-id=16-3): 233 active screens (239 including six archived), five named use-case sections plus shared screens, one Home start point.

| Use case | Workflow | CRUD |
| --- | --- | --- |
| UC-01 Scott — Accessibility & Support | Settings → preferences → preview → save → home. | Save, view, update, reset preferences. |
| UC-02 Praga — Request Help | Choose help type/supporter → confirm → redacted alert/status. | Create, view and update request status; confirm deletion requirement with Praga. |
| UC-03 Kellie — Pause & Check | Number/message/link → privacy → local-check demonstration → checklist → Green/Amber/Red → next step. Overseas number Red; unknown never Green. | Explicit save, retrieve/filter, edit note/outcome, delete. |
| UC-04 Nabila — Money Mule Guard | Screening → warning → refusal or remediation. | Create, view, update, delete guard records. |
| UC-05 Yu Heng — Safety Helper | Privacy → question → simulated masking/reply → next step → opt-in summary. | Create, view, rename/note, delete chat summaries. |

Onboarding, contacts/consent, practice and supporter portal are shared features. See [individual use cases](use-cases/README.md).

The Figma prototype simulates intended behaviour using fictional data, not live detection, persistence, calls, GPS, speech or AI. The Flask implementation is not updated by this documentation change. Group reported successful prior-version testing; new routes require a fresh click-through.


## Regression audit

233 active screens, 6 archived screens (239 total), 1,768 active navigation connections and 649 visible action placeholders. The structural audit found all 233 active screens reachable from Home, no broken destinations, no disconnected visible action placeholders, and no out-of-frame text or overlapping action placeholders.

The new preference and guard-record outcomes are predefined Figma demo states, not persistent application data. A single selected preference is shown in the corresponding saved-settings and Home demonstration; unrelated routes can return to the baseline sample. The revised routes require manual Present-mode testing; no additional student or peer test result is claimed.
