# Design systems for product designers

## What the source books contribute

This course draws on the two supplied PDFs, inspected through extracted text, chapter bookmarks, representative chapter passages, and rendered pages. The PDFs remain outside the repository. Lesson copy, exercises, fictional cases, questions, and worked answers are original; the course does not reproduce either book.

**Design Systems Handbook**, Marco Suarez, Jina Anne, Katie Sylor-Miller, Diana Mounter, and Roy Stanfield, InVision, supplied 222-page PDF. Chapter 5 also credits Sophie Tahran. The file was produced in April 2019; this is file metadata, not a verified publication date.

- Chapter 1, PDF pp. 4–23: reusable components and shared standards, design debt, scale, and maintenance. Teach the relationship between reuse and purpose. Qualify claims that improvements automatically reach products: distribution, version adoption, integration, and testing still matter.
- Chapter 2, PDF pp. 24–75: multidisciplinary participation, research with system users, team models, foundations, and visual language. Teach small starts and shared ownership. Its spacing choices are examples, not universal requirements.
- Chapter 3, PDF pp. 76–121: consistency, dependencies, reuse, accessibility, testing, breaking changes, versioning, and performance. This is the engineering backbone. Teach contracts and change impact without requiring designers to write production code.
- Chapter 4, PDF pp. 122–165: pilot projects, incremental rollout versus broad redesign, collaboration, findability, releases, and public/private documentation. Teach adoption as supported product work. Historical tool and product examples are not current recommendations.
- Chapter 5, PDF pp. 166–189: vision, principles, process, voice, and tone. Teach these as everyday decision aids rather than slogans.
- Chapter 6, PDF pp. 190–217: shared standards, platform gaps, feedback, and future tooling. Separate useful questions from predictions about automation and AI; generated artifacts still need review.

**Design Systems: A practical guide to creating design languages for digital products**, Alla Kholmatova, Smashing Media AG, 2017, supplied 289-page PDF. Printed chapter pages are one less than the PDF page numbers below. Introductory pages use Roman numerals.

- Chapter 1, PDF pp. 19–46: connected patterns and shared practices serving a product purpose. A library captures part of a system; creating the library does not establish the working practices.
- Chapter 2, PDF pp. 47–63: useful principles are specific enough to guide tradeoffs, addressed to the team, and tested through decisions.
- Chapters 3–4, PDF pp. 64–107: functional patterns support behavior; perceptual patterns shape how the product feels. Teach both together, including hierarchy, content, and relationships between styles.
- Chapter 5, PDF pp. 108–134: naming, shared language, glossaries, and multidisciplinary discussion. A name should express purpose and help colleagues find and choose a pattern.
- Chapter 6, PDF pp. 135–166: strictness, modularity, and distribution are continua shaped by product and organization. Avoid presenting one governance model as universally mature.
- Chapter 7, PDF pp. 167–184: business support, manageable plans, visible work, and knowledge sharing. Historical productivity anecdotes are case reports, not promised outcomes.
- Chapter 8, PDF pp. 185–212: purpose-directed functional inventory, behavior, grouping, specificity, and special cases. Audit needs and behavior before merging similar-looking things.
- Chapter 9, PDF pp. 213–243: perceptual inventory begins with purpose and feel; record what color, type, spacing, motion, and voice do. A smaller palette alone does not create consistent meaning.
- Chapter 10, PDF pp. 244–285: multidisciplinary libraries, organization and findability, lightweight documentation, relationships, examples, and ongoing upkeep. Teach a library through an actual consumption task.

## Synthesis and boundaries

Kholmatova supplies the conceptual spine: purpose → principles → patterns → shared language → practices. The Handbook adds the delivery loop: research → build → test → pilot → release → support → improve. The course interleaves those strands so learners make a decision and use it before expanding the system.

Modern semantic token layers, design-tool variables, contemporary accessibility criteria, and present-day component APIs are editorial extensions, not claims that the books teach today's tools. Supplementary references are W3C WCAG 2.2, the WAI ARIA Authoring Practices Guide, the Design Tokens Community Group format specification, and Semantic Versioning. DTCG is a community specification, not a W3C Recommendation. A Figma component is not production implementation. Neither reuse nor a passing automated check establishes product accessibility.

This course develops design-system judgment for UI, UX, and product designers. Production package development, advanced token build pipelines, native platform implementation, and full accessibility conformance assessment need further specialist study. No external book, paid software, coding, or live research participant is required to complete the core path.

## Learning outcomes

A learner should be able to identify a worthwhile shared problem; audit patterns by purpose and behavior; define a few useful foundations and semantic tokens; specify components, content, states, and boundaries; check an assembled flow; write usable documentation; and plan ownership, releases, migration, adoption, and measurement.

Completion records attendance and recall separately from project quality. A quiz score cannot establish professional competence. A colleague or mentor can review the final evidence with the rubric below.

## Eight modules and an eight-week study plan

All weeks contain four approximately ten-minute guided lessons. These are editorial estimates including reading and questions, not measured learner timings. Each week adds a suggested 45–60 minutes of project work and 15 minutes of recall. Total: about 5 hours 20 minutes guided learning plus 6–8 hours project work and 2 hours review. Reading the books is optional extra time.

| Week | Module and decisions | Project output | Experienced-designer stretch |
| --- | --- | --- | --- |
| 1 | Understand the system: purpose, people, principles, scope | A one-page charter and one bounded pilot | Compare building, adopting, and extending an existing system |
| 2 | Audit and find patterns: inventory, behavior, visual meaning, naming | Six inventory records and a keep/merge/separate decision | Audit a cross-team disagreement about a pattern |
| 3 | Set foundations: color roles, type and spacing, icons and motion, tokens | A small foundation sheet and a token dependency map | Explore two brands or density modes without semantic drift |
| 4 | Specify components: boundaries, variants, states, composition | Two component contracts and one flow | Reduce invalid variant combinations through API design |
| 5 | Make the flow inclusive: keyboard, contrast, content stress, evaluation | A test matrix, findings, and a revised flow | Compare behavior across input methods and platforms |
| 6 | Connect design, code, and docs: libraries, APIs, guidance, releases | A component usage page and a change note | Trace design/code drift and propose a reconciliation process |
| 7 | Operate the system: ownership, contributions, adoption, measures | A contribution route and a supported pilot rollout | Plan distributed ownership with explicit review responsibilities |
| 8 | Deliver and improve: assemble, test, migrate, explain | A small system case study and a 30-day improvement plan | Review a new transfer case and explain where reuse should stop |

### A repeatable weekly rhythm

Session A: two lessons; predict the next decision before reading its worked example. Session B: two lessons, then explain one earlier idea without notes. Session C: make the module output, compare it with its self-check, and revise one thing. On another day, use flashcards and explain why an answer fits. Missed a week? Resume the next unfinished module; do not double the workload automatically.

Beginners follow the order and use the supplied fictional case. Practising designers can use a product they have permission to inspect. Experienced designers can attempt each module decision first, then read to challenge their assumptions and take the stretch task. All paths use the same outcomes and evidence checks.

### Lesson rhythm and teaching voice

Open with a familiar situation. Explain one main decision in ordinary words and define a technical term when first needed. Show a worked choice, including the condition under which it would change. Finish with two scenario questions and reasoned feedback, one small project task, a recall card, and precise optional reading. Use concrete names such as “field error” before introducing “semantic token.” No joke distractors, forced enthusiasm, unexplained abbreviations, or universal rules about spacing scales and component counts.

## A cumulative project: Common Ground

Common Ground is a fictional community workshop booking service with two small product teams: browsing/booking and booking management. It is a teaching fixture, not user research. Build only a browse → reserve → confirmation flow, with a booking-management view to test whether a shared action or field can be reused. Paper, a design tool, or a coded prototype are equally valid artifacts.

Supplied facts: Browse uses a filled Reserve button; Manage uses a filled Cancel booking button. Both use the same blue, without any other consequence cue. A required email field is called Email on one screen and Contact on another. One form has an inline error; another loses all typed values after a failed submit. The “Evening pottery workshop — beginners welcome” title wraps onto several lines on a narrow screen. A reservation request can be pending, confirmed, or failed; only a confirmed request should promise a place. These facts give problems to reason about; they are not observations of real people.

The two teams have four weeks to pilot one booking flow. There is one designer, one engineer, a product lead, and access to a content reviewer for a short review. A separate booking-management screen can be mocked for transfer checks. Do not propose replacing the entire product or invent a staffed central team.

Optional own-product route: replace the fixture with a bounded flow, remove private data, and record permission and evidence limits. Clearly distinguish a prediction, a supplied fictional fact, a review finding, and an observation from a study. A self walkthrough is useful inspection, not a usability study. Do not claim results for a prototype nobody tested.

### Worked thread

Inventory: Reserve submits a request; Cancel booking changes an existing reservation and may have consequences. Keep a common Button implementation if its interaction contract fits; distinguish destructive intent, wording, emphasis, and confirmation/recovery policy. Similar shapes do not establish identical tasks.

Principle: “Show the booking state before offering the next action.” This chooses pending feedback over prematurely announcing success. It does not justify disabling unrelated navigation.

Token: a button background references `action.primary.background`, which references a palette value in each theme. A destructive action references a separate purpose. Do not repoint every blue value to a new brand color without checking meaning and contrast pairs.

Contract: a Reserve action needs a label, activation behavior, pending feedback, and a way to report failure while preserving entered values. Product code owns the reservation request. The shared button does not decide whether a booking succeeded.

Pilot acceptance: submit valid fixture details; show pending; demonstrate a failure without losing values; correct and retry; show confirmation only after the simulated success response. Repeat using a keyboard, long content, a narrow viewport, and the selected appearance. Report what was inspected and which checks remain unperformed.

Release: if a documented `loading` prop becomes `status`, provide the mapping, changed behavior, version compatibility, owner, migration window, and product-level verification. Labeling it a breaking change is useful only when adopters know what to do.

### Final artifacts and rubric

Keep eight module notes with links or descriptions of artifacts. Submit the charter; inventory and rationale; foundations/token map; two contracts with states; assembled flow and evaluation record; usage guidance; contribution/rollout plan; and migration/decision memo. Record unresolved assumptions and the next check.

Rate each dimension 0 missing, 1 stated, 2 supported by an artifact, or 3 supported with reasoning and limits:

1. Purpose and scope: one real problem and a feasible pilot.
2. Pattern judgment: a defensible reuse or separation decision based on behavior.
3. Foundations and contracts: clear meaning, dependencies, state, and content responsibilities.
4. Inclusion and evaluation: concrete checks, findings, revisions, and honest coverage limits.
5. Documentation and collaboration: another person can choose, use, and request a change.
6. Sustainable change: ownership, migration, support, measures, and a credible next step.

For transfer, a third team proposes turning every workshop card into one universal card for receipts, classes, and emergency notices. Explain what you would inspect, what can be shared, and what should remain specific. Do not assume that reducing the component count is the objective.

## Release and validation

Reuse Graphnotes' course overview, lesson reader, scoped progress, quiz/review scheduling, Sources, preferences, and backups. Add a course-specific study plan, plain-language glossary, and saved module workspace without enabling visualization or HCI projects. Preserve existing IDs and backups. Include structure/reference checks, route rendering, course isolation, malformed data, and backup round trips. Run the repository's learning tests, TypeScript, build, and Astryx built-output doctor.

Learner review remains a future activity: ask a novice and a practising designer to explain a new example, find guidance, complete an output, and report confusing words and actual time. No learner testing has been conducted for this authoring work; time and learning-effectiveness claims must remain estimates.
