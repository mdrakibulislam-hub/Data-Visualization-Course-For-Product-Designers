export const designSystemsId = "design-systems";

export const systemModuleIds = ["charter", "inventory", "foundations", "components", "inclusion", "guidance", "operations", "delivery"] as const;
export type SystemModuleId = typeof systemModuleIds[number];
export const systemRubricIds = ["purpose", "patterns", "contracts", "inclusion", "collaboration", "change"] as const;
export type SystemRubricId = typeof systemRubricIds[number];

export const systemOutputs = [
  {
    id: "charter", title: "Charter", output: "A one-page charter and one bounded pilot.",
    prompt: "Name the shared problem, product audience, system users, two useful principles, pilot flow, non-goals, owner, and a success measure. Label facts and assumptions.",
    checks: "Can a colleague explain the problem and why this pilot fits the available team? Do the principles change a concrete decision?",
    example: "Help Browse and Manage communicate booking state consistently. Pilot browse → reserve → result with a Button and Text field. Keep payment and a full product redesign outside scope. Show pending honestly before confirming a place.",
    stretch: "Compare adopting, extending, and building. Explain fit, licensing, engineering constraints, and the ongoing cost of your choice.",
  },
  {
    id: "inventory", title: "Inventory", output: "Six inventory records and a keep, merge, or separate decision.",
    prompt: "Record location, purpose, label, state, behavior, content, owner, and evidence type for six examples. Add one merger, one separation, shared names, and an unresolved question.",
    checks: "Does each decision refer to behavior or purpose rather than visual resemblance alone? Can someone distinguish case facts from your predictions?",
    example: "Reserve starts a request; Cancel booking changes an existing booking. They may share Button mechanics, while intent, wording, consequence, and recovery policy remain distinct. Contact and Email need a requirement check before merging.",
    stretch: "Resolve a cross-team disagreement about a pattern. Show the evidence each team needs and the boundary of the shared solution.",
  },
  {
    id: "foundations", title: "Foundations", output: "A small foundation sheet and a token dependency map.",
    prompt: "Define color roles and pairs, text roles, spacing relationships, an icon rule, motion and writing rules, and a five-token dependency map. Include two themes and checks still to perform.",
    checks: "Are roles meaningful across themes? Can you trace consumers of a changed value? Do content, contrast, and reduced-motion needs remain visible?",
    example: "button.primary.background → action.primary.background → a theme-specific palette value. Destructive intent has its own role. A failure includes explanatory text; red is an additional cue. A spacing scale supports grouping rather than enforcing a numeric base everywhere.",
    stretch: "Try a second brand or a density mode. Keep semantic meaning stable and explain which decisions legitimately vary.",
  },
  {
    id: "components", title: "Components", output: "Two component contracts and one recoverable booking flow.",
    prompt: "Specify Button and Text field purpose, inputs, supported choices, states, behavior, accessible names, focus, content, and non-goals. Draw pending, failure, retry, and confirmation; add one Manage use.",
    checks: "Are invalid configurations addressed? Is product request logic separated from the control? Are entered values preserved after the supplied failure?",
    example: "The Button presents the action and supplied state. Product logic sends the request and establishes its result. The field exposes a label and error relationship. The form pattern preserves values and explains retry; it confirms only after success.",
    stretch: "Propose an API that prevents contradictory variant choices. Explain which configuration belongs in the component and which stays in the product pattern.",
  },
  {
    id: "inclusion", title: "Inclusion", output: "A test matrix, a finding, and a revision with evidence limits.",
    prompt: "Cover keyboard/focus, feedback, contrast pairs, narrow width, long and localized content, enlarged text, and reduced motion. Record planned or performed checks, findings, revisions, rechecks, and gaps.",
    checks: "Are actual results separated from expected results? Does the record show what changed? Avoid treating one automated check as complete accessibility evidence.",
    example: "Inspection plan: submit using a keyboard, reveal a field error, reach it, correct it, and retry without losing values. Record the actual focus and announcement behavior if checked. Until then, label the outcome as expected, not observed.",
    stretch: "Compare another input method or platform. Explain differences in implementation that preserve the same user intent.",
  },
  {
    id: "guidance", title: "Guidance", output: "A component usage page and a practical release note.",
    prompt: "Write purpose, use/avoid, example and misuse, contract, access/content notes, design/code references, supported status, owner, and a contribution route. Add loading → status migration guidance.",
    checks: "Could someone choose and use the part without your narration? Does the release explain compatibility, mapping, behavior, timing, and verification?",
    example: "Use Text field for a short, labeled response. A format error explains correction; a service failure is not mislabeled as an invalid email. For a renamed input, show old → new mapping, the changed behavior, release policy, owner, and affected-state checks.",
    stretch: "Trace design/code drift and propose a reconciliation trigger, decision owner, and way to verify that consumers receive the update.",
  },
  {
    id: "operations", title: "Operations", output: "A contribution route, supported pilot rollout, and defined measures.",
    prompt: "Assign decision and review responsibilities, support and backup, exceptions, contribution states, adoption steps, and pause conditions. Define three measures, including collection, scope, baseline, and limits.",
    checks: "Does responsibility match capacity? Can a contributor see the next step? Do adoption claims define eligible work and supported versions?",
    example: "Designer and engineer maintain the pilot; the content reviewer checks wording at agreed points; the product lead protects time. Pilot with Browse, verify the Manage use, then expand. Measure eligible use, a comparable assembly task, and recovery defects without inventing results.",
    stretch: "Plan distributed ownership for three teams while keeping review accountability and maintenance time explicit.",
  },
  {
    id: "delivery", title: "Delivery", output: "A system case study, transfer response, and a 30-day improvement plan.",
    prompt: "Link the flow and artifacts. Explain alternatives, evidence, revisions, limits, staged migration, supported fallback, owners, and next improvements. Respond to the universal-card transfer case and rate the rubric.",
    checks: "Can a reviewer trace one decision from purpose to rendered state? Are simulated behavior, inspection, fictional facts, and participant evidence distinguished? Is the next step justified?",
    example: "Reserve remains pending until its result is known. A simulated failure preserves details. A real implementation still needs request and integration verification. Expand only after the pilot and support checks; keep receipts and emergency notices specific if their needs differ.",
    stretch: "Review the universal-card proposal without reading your old rationale. Identify what can be shared, what should stay specific, and what new evidence could change that judgment.",
  },
] as const satisfies readonly { id: SystemModuleId; title: string; output: string; prompt: string; checks: string; example: string; stretch: string }[];

export const systemRubric = [
  { id: "purpose", title: "Purpose and scope", criterion: "One useful shared problem and a feasible, bounded pilot." },
  { id: "patterns", title: "Pattern judgment", criterion: "Reuse and separation justified by task, behavior, and content." },
  { id: "contracts", title: "Foundations and contracts", criterion: "Clear meaning, dependencies, supported states, and responsibilities." },
  { id: "inclusion", title: "Inclusion and evaluation", criterion: "Concrete checks, accurate evidence labels, revisions, and coverage limits." },
  { id: "collaboration", title: "Documentation and collaboration", criterion: "Another person can choose, use, and request a change to the system." },
  { id: "change", title: "Sustainable change", criterion: "Ownership, migration, support, measures, and a credible next step." },
] as const satisfies readonly { id: SystemRubricId; title: string; criterion: string }[];

export const systemCase = {
  title: "Common Ground workshop booking",
  brief: "A fictional community workshop service has Browse and Manage booking teams. Improve browse → reserve → result, then check one shared use in Manage. There is one designer, one engineer, a product lead, and a short content review; the pilot has four weeks. Paper, design-tool, and coded artifacts are equally welcome.",
  facts: [
    "Browse uses a filled Reserve button. Manage uses a filled Cancel booking button with the same blue and no other consequence cue.",
    "A required email field is labeled Email on one screen and Contact on another. Check the intended requirement before treating them as identical.",
    "One form shows an inline error. Another loses all entered values after a failed submit.",
    "The title ‘Evening pottery workshop — beginners welcome’ wraps across several lines on a narrow screen.",
    "A reservation can be pending, confirmed, or failed. Only a confirmed response establishes that a place is reserved; a timeout may leave an unknown result.",
  ],
  transfer: "A third team proposes a universal card for workshop previews, receipts, and emergency notices. Explain what you would inspect, what can be shared, what should remain specific, and what evidence could change your decision.",
};

export const systemGlossary = [
  { term: "Design system", meaning: "Connected reusable patterns, shared decisions, and practices serving a product purpose.", example: "Button and field contracts, usage guidance, ownership, releases, and support for booking teams." },
  { term: "Component", meaning: "A reusable interface part with a defined responsibility and behavior.", example: "A Button presents an action; booking logic determines the request outcome." },
  { term: "Pattern", meaning: "A recurring solution to a problem in a particular context.", example: "A recoverable form combines fields, errors, preserved values, and retry behavior." },
  { term: "Functional pattern", meaning: "A repeated solution supporting what someone needs to do.", example: "Choose a session or correct a failed reservation request." },
  { term: "Perceptual pattern", meaning: "A repeated choice that shapes how the product feels and is understood.", example: "Hierarchy, spacing, type, color, motion, and voice combine to feel dependable." },
  { term: "Principle", meaning: "A shared guide for a decision or tradeoff, with a reason and a boundary.", example: "Show the booking state before offering the next action." },
  { term: "Inventory", meaning: "A structured record of existing UI and its purpose, behavior, and context.", example: "Record location, label, state, owner, and what happens after a failed submit." },
  { term: "Design token", meaning: "A named value or reference sharing a design decision across uses.", example: "space.group separates related form groups consistently." },
  { term: "Semantic token", meaning: "A token whose name describes purpose rather than a particular appearance.", example: "action.primary.background keeps its meaning across light and dark mappings." },
  { term: "Alias", meaning: "A reference from one named token to another instead of repeating a raw value.", example: "A button background references an action role, which references a palette value." },
  { term: "Theme", meaning: "A coherent set of mappings for a visual context.", example: "A dark theme maps text and surface roles to pairs checked together." },
  { term: "Variant", meaning: "A supported configuration choice within a component.", example: "A destructive intent differs from a compact size and a pending state." },
  { term: "State", meaning: "A condition the interface or process is currently in.", example: "Pending means the request has started but confirmation is not yet known." },
  { term: "Contract", meaning: "The promise a component makes and the responsibilities it leaves to its consumer.", example: "The field exposes a label and error relationship; the product supplies validation results." },
  { term: "API", meaning: "The inputs and outputs other code relies on to use a part.", example: "A status input selects a supported presentation rather than several contradictory flags." },
  { term: "Composition", meaning: "Arranging parts and relationships to support a complete task.", example: "A booking form needs a readable order, clear action, and recovery, even with tested parts." },
  { term: "Affordance and signifier", meaning: "An affordance is an action made possible; a signifier communicates where or how to act.", example: "An actionable button supports activation; its label and appearance help communicate that action." },
  { term: "Focus", meaning: "The current interaction location for keyboard input.", example: "After closing a dialog, return focus to the invoking control or another logical place." },
  { term: "Accessible name", meaning: "The name exposed to assistive technology for an element.", example: "An icon-only Close control needs a name that communicates its action." },
  { term: "Responsive behavior", meaning: "Rules for adapting content and layout to available space.", example: "Let a long workshop title wrap and a form stack without losing information." },
  { term: "Localization", meaning: "Adapting language and conventions for a locale.", example: "Check longer labels, date formats, and right-to-left reading rather than swapping words alone." },
  { term: "Governance", meaning: "How a team proposes, decides, reviews, releases, and supports shared changes.", example: "A small pilot has a decision owner, review partners, backup, and exception route." },
  { term: "Contribution", meaning: "A proposed improvement taken through a shared review and support process.", example: "Explain why existing patterns cannot support an availability chooser before adding one." },
  { term: "Pilot", meaning: "A bounded first use that tests a system in a real task.", example: "Try two contracts in one booking flow before expanding to more areas." },
  { term: "Adoption", meaning: "Actual use of a defined supported part in eligible work.", example: "Count supported field uses against eligible forms, with exceptions and version scope." },
  { term: "Deprecation", meaning: "Notice that a supported feature should be replaced before later removal.", example: "Map loading to status and explain timing while the old input remains supported." },
  { term: "Breaking change", meaning: "A change that makes a previously supported use incompatible.", example: "Removing a documented public input requires a compatibility and migration plan." },
  { term: "Migration", meaning: "The planned work to move consumers from an old supported form to a new one.", example: "Update design, code, tests, and guidance, then verify the affected product paths." },
  { term: "Design debt", meaning: "Accumulated design decisions that make future change harder or less coherent.", example: "Several undocumented email patterns require repeated correction and coordination." },
  { term: "Evidence", meaning: "Information supporting a claim, with its source and limits made explicit.", example: "A fictional case fact, an inspection finding, and a participant observation are different evidence types." },
];

export const designSystemsContent = { outputs: systemOutputs, rubric: systemRubric, glossary: systemGlossary, case: systemCase };
export type DesignSystemsContent = typeof designSystemsContent;
