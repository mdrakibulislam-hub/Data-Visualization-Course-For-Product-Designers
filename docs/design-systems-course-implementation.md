# Design systems course implementation

The available course is registered as `design-systems`. Its source analysis, teaching rationale, eight-week study plan, original Common Ground case, and rubric are documented in [design-systems-course-plan.md](design-systems-course-plan.md).

## Learning content

The course contains eight modules, 32 original lessons, 64 scenario questions with feedback, and 32 recall cards. Guided lesson estimates total 320 minutes. The study plan adds 6–8 hours of cumulative project work and 2 hours of review, with optional source reading outside these estimates. These timings are editorial estimates, not learner-test results.

Content lives under `apps/web/src/course/design-systems/`:

- `foundations.ts`: understanding the system, research with consumers, principles, scope, inventory, patterns, and shared language.
- `components.ts`: visual foundations, token dependencies, component boundaries, configuration, states, and composition.
- `delivery.ts`: access, feedback, content stress, quality evidence, design libraries, implementation, documentation, and releases.
- `practice.ts`: ownership, contribution, adoption, measures, pilot assembly, evaluation, migration, and transfer.
- `curriculum.ts`: the ordered module sequence.
- `sources.ts`: the two book guides and four contemporary supplementary references. PDF locators refer to the supplied files; the PDFs are not copied into the repository.
- `data.ts`: eight module outputs, self-checks, worked examples, stretch tasks, the fictional case, a six-part rubric, and 30 glossary entries.
- `pages.tsx`: the study plan, saved project workspace, and searchable glossary, using existing Astryx components and course layouts.

Core learning is self-contained. Paper, design-tool, and coded projects are supported. The course distinguishes represented behavior from implemented behavior, and predictions, fictional case facts, inspection findings, and participant observations. Completing a lesson, answering a quiz, checking a project output, and rating one's work remain different records; none claims independent certification.

## Routes and navigation

- `/courses/design-systems`: course overview and full outline.
- `/courses/design-systems/lessons/<lesson-id>`: the shared reader, questions, feedback, practice prompt, module workspace link, and optional reading.
- `/courses/design-systems/study-plan`: pace, entry routes, weekly outputs, stretch tasks, and recall guidance.
- `/courses/design-systems/project`: Common Ground or own-product route, fictional case facts, eight saved notes, self-checks, worked examples, transfer case, and rubric.
- `/courses/design-systems/glossary`: searchable definitions and examples, with a clear empty state.
- `/courses/design-systems/quizzes`, `/review`, `/sources`, and `/preferences`: shared course-scoped tools.

`supportsCoursePage` validates the route against the selected course. HCI keeps its own practice, project, and glossary renderers. Design Systems cannot enter the HCI lab, and Data Visualization keeps its existing subject-specific project URLs. The library uses two courses per row and a subject-specific shared-style preview for Design Systems. `course/overview-system.tsx` animates a shared color and corner decision across a button, field, and selected option; its Color and Corners controls allow direct changes. The course overview reuses the preview with explanatory context. The animation pauses for hover/focus, supports explicit pause/play, stops outside the viewport or in background tabs, and respects reduced motion. These choices affect only the specimen, not the application theme. The published subject is removed from course requests automatically.

## Persistence and export

Design Systems uses `graphnotes.course-progress.v2.design-systems`. Its `designSystems` record contains the selected route, up to eight 6,000-character module notes, module self-checks, and six integer ratings from 0 to 3. The parser admits only known module and rubric IDs. Missing data in an older v2 record gets empty defaults. Other courses clear this subject-specific record during parsing; their existing records and old Data Visualization migration remain supported.

Meaningful workspace changes use `system-pilot` in the existing learning-activity calendar. Route switching intentionally preserves the same set of notes, as stated in the workspace. These are two routes through one project, not independent projects. Update evidence labels if changing the case.

Preferences exports/imports the full course-matched v2 backup. The project page also downloads readable Markdown notes with evidence labels, output checks, and rubric ratings. Markdown is a reading/sharing artifact, not a restorable backup. The existing storage failure handling keeps work in the tab and the project page explains how to preserve it.

## Verification

The learning command includes `tests/design-systems-course.test.ts` and `apps/web/tests/design-systems-render.test.tsx`. These check complete content and references, quiz IDs, module/workspace alignment, old backups, validation of malformed records, isolation between all three courses, project activity, export wording, course-specific copy, and route guards. The catalog test now uses explicit fixtures for single-item topics; the real registry legitimately has two Design foundations courses.

Release checks:

- `bun run test:learning`: 55 passing tests, 0 failures.
- `bun run --cwd apps/web tsc --noEmit`: passes.
- `CI=1 bun run build`: passes. Vite reports its bundle-size advisory; the application still has a large shared catalog/content chunk.
- `bun run astryx doctor --built dist`: 26 passed, 0 warnings, 0 failures. This verifies built Astryx assets, not a complete source or accessibility audit.

Browser checks use the actual local Vite app: project note, check, and rubric persistence after reload; a real Markdown download; dark and sepia screenshots; glossary search and its no-result/clear path; the 390px study-plan layout without horizontal overflow; lesson questions with retry and saved answers; completion and resume to the next lesson; and a simulated storage-write failure that keeps edits in the tab and shows the preservation warning. Screenshots and temporary book extracts remain outside the repository. There has been no learner study or full accessibility conformance assessment; those remain distinct follow-up evaluations.
