import type { ArticleSource, Source } from "../sources";

export const designSystemsBooks: readonly Source[] = [
  {
    id: "ds-kholmatova",
    title: "Design Systems: A practical guide to creating design languages for digital products",
    credit: "Alla Kholmatova · Smashing Media AG · 2017",
    scope: "The supplied 289-page PDF informs purpose, principles, functional and perceptual patterns, shared language, and sustainable practices. All course explanations and exercises are original and self-contained.",
    perspective: "A library captures patterns; the system also includes the practices connecting them. Choose approaches that fit the product and team. Lesson locators use PDF page numbers; printed chapter page numbers are one lower.",
    parts: [
      { title: "Chapters 1–2 · PDF pp. 19–63", note: "Connect patterns to product purpose. Test principles against a tradeoff and an exception." },
      { title: "Chapters 3–5 · PDF pp. 64–134", note: "Distinguish functional behavior and perceptual qualities. Use purpose-led names and shared discussion across disciplines." },
      { title: "Chapters 6–7 · PDF pp. 135–184", note: "Strictness, modularity, and organizational distribution vary with context. Make a feasible plan and a case for sustained support." },
      { title: "Chapters 8–9 · PDF pp. 185–243", note: "Audit behavior and visual meaning before consolidating parts. Preserve legitimate differences rather than minimizing every count." },
      { title: "Chapter 10 · PDF pp. 244–285", note: "Organize documentation around the work people need to do. Show purpose, relationships, examples, and ownership; improve it over time." },
    ],
  },
  {
    id: "ds-handbook",
    title: "Design Systems Handbook",
    credit: "Marco Suarez, Jina Anne, Katie Sylor-Miller, Diana Mounter, and Roy Stanfield · InVision · supplied 222-page PDF",
    scope: "The supplied file informs the course's team, engineering, pilot, adoption, and maintenance decisions. Chapter 5 also credits Sophie Tahran. The PDF was produced in 2019; that metadata does not establish its publication date.",
    perspective: "Treat the system as an ongoing product. Reuse needs stable contracts, testing, distribution, support, and adoption. Historical tools, statistics, and automation predictions are context from the book, not current promises.",
    parts: [
      { title: "Chapters 1–2 · PDF pp. 4–75", note: "Shared standards and reusable components need multidisciplinary participation, system-user research, and intentional visual foundations." },
      { title: "Chapter 3 · PDF pp. 76–121", note: "Consistency, dependencies, reuse, accessibility, robustness, versions, and performance establish engineering responsibilities. A component update still needs adoption and integration checks." },
      { title: "Chapter 4 · PDF pp. 122–165", note: "Use a meaningful pilot, improve findability, support adopters, and choose a manageable release strategy." },
      { title: "Chapter 5 · PDF pp. 166–189", note: "Vision, principles, process, and voice create alignment beyond the component library." },
      { title: "Chapter 6 · PDF pp. 190–217", note: "Use the questions about standards, platform gaps, and feedback. Evaluate future-tooling proposals rather than treating them as proven capabilities." },
    ],
  },
];

/** Contemporary references supplement the books; they are optional for the core path. */
export const designSystemsArticles: readonly ArticleSource[] = [
  { id: "ds-wcag", title: "Web Content Accessibility Guidelines 2.2", credit: "W3C Recommendation", url: "https://www.w3.org/TR/WCAG22/", note: "Look up exact criteria and exceptions: 1.4.1 use of color, 1.4.3 contrast, 1.4.10 reflow, 1.4.11 non-text contrast, 2.1.1 keyboard, 2.4.7 focus visible, 2.4.11 focus not obscured, and 2.5.8 target size. A small course checklist is not a conformance assessment." },
  { id: "ds-apg", title: "ARIA Authoring Practices Guide", credit: "W3C WAI", url: "https://www.w3.org/WAI/ARIA/apg/", note: "Read the keyboard interface guidance and the relevant widget pattern. Prefer native controls where suitable. A role alone does not implement behavior; patterns require implementation and testing." },
  { id: "ds-tokens", title: "Design Tokens Community Group specifications", credit: "W3C Design Tokens Community Group", url: "https://www.designtokens.org/TR/", note: "Optional technical extension: inspect token values, types, and references in the format specification. These are community specifications, not W3C Recommendations. Tool support and transformations must be checked in the chosen workflow." },
  { id: "ds-semver", title: "Semantic Versioning 2.0.0", credit: "Semantic Versioning contributors", url: "https://semver.org/", note: "Read the rules for the declared public API. A breaking change needs a compatibility and migration plan as well as a major-version label; visual and behavior changes need impact review too." },
];
