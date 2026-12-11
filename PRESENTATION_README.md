# Presentation README

Everything the team needs open during the **Week 9 Proposal Presentation** (20%), taken from the NYP Web Development Project Guidebook (AY2026 S2, v2.5), section 2.7, 2.8 and 3.

At this presentation each person presents their **Use Case**, the **User Journey** and their **AI-Assisted Wireframe Prototype**. The Figma prototype is the demo; no HTML or Java app is shown.

## Open these before you start

| What | Link |
| --- | --- |
| Slides | [WDP slides (Google Slides)](https://docs.google.com/presentation/d/1dmhSXF69_Vjyyo8KAhXsERv-WNnOFaMMnlRnbV2OxfE/edit) |
| Figma prototype (demo) | [Open in Present mode](https://www.figma.com/proto/ypZAb7AZ33hNp6Rpd9SsRK?node-id=16-3) |
| Figma design (editable) | [Open the design](https://www.figma.com/design/ypZAb7AZ33hNp6Rpd9SsRK?node-id=16-3) |
| Use cases | [docs/use-cases/](docs/use-cases/README.md) |
| Business needs | [docs/business-needs.md](docs/business-needs.md) |
| All Figma screens | [Screen_Index.csv](safebuddy/Wireframes/Wireframe%20Safebuddy/Screen_Index.csv) (233 active screens and 6 archived screens with direct links) |

Check before the day: the slides and Figma file are shared with the tutor (view access), and the Figma link opens in Present mode, not the editor.

## Who presents what

| Presenter | Use case | Use case file | Figma flow | Slides |
| --- | --- | --- | --- | --- |
| Scott | UC-01 Personalised Safety & Accessibility Settings | [UC-01](docs/use-cases/UseCase_Scott.md) | [Accessibility & Support](https://www.figma.com/proto/ypZAb7AZ33hNp6Rpd9SsRK?node-id=16-2300) | UC-01 slide |
| Praga | UC-02 Request Help from Trusted Supporter | [UC-02](docs/use-cases/UseCase_Praga.md) | [Request Help](https://www.figma.com/proto/ypZAb7AZ33hNp6Rpd9SsRK?node-id=16-226) | UC-02 slide |
| Kellie | UC-03 Pause & Check | [UC-03](docs/use-cases/UseCase_Kellie.md) | [Pause & Check](https://www.figma.com/proto/ypZAb7AZ33hNp6Rpd9SsRK?node-id=16-1023) | UC-03 slide |
| Nabila | UC-04 Money Mule and Account Safety Guard | [UC-04](docs/use-cases/UseCase_Nabila.md) | [Money Mule Guard](https://www.figma.com/proto/ypZAb7AZ33hNp6Rpd9SsRK?node-id=16-3575) | UC-04 slide and "Say no before it becomes a crime" |
| Yu Heng | UC-05 Ask the Safety Helper | [UC-05](docs/use-cases/UseCase_YuHeng.md) | [Safety Helper](https://www.figma.com/proto/ypZAb7AZ33hNp6Rpd9SsRK?node-id=16-4799) | UC-05 slide |

Group parts: business needs, the use-case overview ("Five use cases, one safe flow") and the user journey ("a fake job texts Alex", UC-01 → UC-03 → UC-05 → UC-04 → UC-02).

## What is marked, and where it is

| Mark | Type | Where to point the assessor |
| --- | --- | --- |
| Innovation (5%) | Group | At least 4 business needs with analysis and key facts: [business-needs.md](docs/business-needs.md) has BN1–BN5, and the slides' "Five needs" slide |
| Proposal (5%) | Group | Empathy and realistic workflows: the user journey slide, [use-cases.md](docs/use-cases.md) and the Figma flows |
| Use Case / User Journey (3%) | Individual | Your use case file: actors, pre/postconditions, main, alternative and exception flows, CRUD |
| AI-Assisted Prototype (4%) | Individual | Your Figma flow, plus your AI prompt-and-refinement record (see below) |
| Presentation (3%) | Individual | Speaking, eye contact, engagement |

## Required AI collaboration records (still to add)

Section 2.8 says every submission must include, as Markdown files in this repo, the use case **and** a prompt-and-refinement record showing the AI-generated wireframe draft next to your revised version. The use cases are done; [Scott's record is present](docs/ai-records/scott-wireframe.md); other members must add or verify their own.

Each person adds `docs/ai-records/UC-0X-wireframe.md` with:

1. **AI tools used** (for example ChatGPT, Claude, Figma AI).
2. **Prompt:** the use case text you gave the AI.
3. **AI draft:** a screenshot or description of what it produced.
4. **What you changed and why:** kept, changed or rejected, with reasons tied to the use case and PWID needs.
5. **Self-check** against the use case (every main, alternative and exception flow has a screen).
6. **Peer review** notes from 2 teammates.

## Before the presentation

- [ ] Slides and Figma shared with the tutor.
- [ ] Each person has walked through their Figma flow in Present mode.
- [ ] AI prompt-and-refinement records added to `docs/ai-records/`.
- [ ] Yu Heng's slide: the "Add Claude Clauses Here" placeholder is filled in or removed.
- [x] Repository number-check references corrected to UC-03.
- [ ] Correct the source Google Doc's outdated references.
- [x] Figma: five separate named use-case sections and one integrated Home starting flow.
- [ ] Recheck revised routes; previous group testing was reported successful.
- [ ] Complete genuine peer-review annotations and original/revised evidence.

## Later presentations (for reference)

- **Week 15 Project Design Review (10%):** System Architecture and Tech Stack (group); DB Schema, API Interface, Folder Structure and AI design process (individual).
- **Week 18 Final Presentation (30%):** integrated Flask app demo with session and test data, code review, LinkedIn post. The Flask app in this repo is the start of that; see the [README](README.md).

The people in the use cases and demo (Alex, Mum, Sam) are fictional.


Latest regression audit: 233 active screens, 6 archived screens (239 total), 1,768 active navigation connections and 649 visible action placeholders. The structural audit found all 233 active screens reachable from Home, no broken destinations, no disconnected visible action placeholders, and no out-of-frame text or overlapping action placeholders. The new preference and guard-record outcomes are predefined Figma demo states, not persistent application data. A single selected preference is shown in the corresponding saved-settings and Home demonstration; unrelated routes can return to the baseline sample. The revised routes require manual Present-mode testing; no additional student or peer test result is claimed.
