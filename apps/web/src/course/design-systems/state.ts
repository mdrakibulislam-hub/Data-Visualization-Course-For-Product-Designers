import { systemModuleIds, systemRubricIds, type SystemModuleId, type SystemRubricId } from "./data";

export type SystemProgress = {
  path: "case" | "own";
  notes: Partial<Record<SystemModuleId, string>>;
  checks: SystemModuleId[];
  ratings: Partial<Record<SystemRubricId, number>>;
};
export const emptySystemProgress = (): SystemProgress => ({ path: "case", notes: {}, checks: [], ratings: {} });
const object = (value: unknown): Record<string, unknown> => value && typeof value === "object" && !Array.isArray(value) ? value as Record<string, unknown> : {};

/** Additive to v2 backups: older records simply start with an empty workspace. */
export function parseSystemProgress(value: unknown): SystemProgress {
  const raw = object(value);
  const next = emptySystemProgress();
  next.path = raw.path === "own" ? "own" : "case";
  const notes = object(raw.notes);
  for (const id of systemModuleIds) if (typeof notes[id] === "string") next.notes[id] = notes[id].slice(0, 6000);
  next.checks = systemModuleIds.filter((id) => Array.isArray(raw.checks) && raw.checks.includes(id));
  const ratings = object(raw.ratings);
  for (const id of systemRubricIds) {
    const rating = ratings[id];
    if (typeof rating === "number" && Number.isInteger(rating) && rating >= 0 && rating <= 3) next.ratings[id] = rating;
  }
  return next;
}
