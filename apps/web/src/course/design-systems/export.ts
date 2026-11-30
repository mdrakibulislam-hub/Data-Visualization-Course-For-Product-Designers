import { systemOutputs, systemRubric } from "./data";
import type { SystemProgress } from "./state";

export function exportSystemProject(project: SystemProgress) {
  const sections = systemOutputs.map((output, index) => `## ${index + 1}. ${output.title}\n\n${project.notes[output.id] || "No notes yet."}\n\nSelf-check: ${project.checks.includes(output.id) ? "marked" : "not marked"}.`).join("\n\n");
  const ratings = systemRubric.map(({ id, title }) => `- ${title}: ${project.ratings[id] === undefined ? "not rated" : `${project.ratings[id]}/3`}`).join("\n");
  return `# Design systems project\n\n${project.path === "case" ? "Guided case: Common Ground is fictional. Supplied facts are not observations of real users." : "Own product: document permission, context, evidence sources, and limits. Do not include private data."}\n\nDistinguish predictions, supplied fictional facts, inspection findings, and participant observations in the notes below.\n\n${sections}\n\n## Self-review\n\n0 missing; 1 stated; 2 supported by an artifact; 3 supported with reasoning and limits. Self-review is not independent grading.\n\n${ratings}\n`;
}
