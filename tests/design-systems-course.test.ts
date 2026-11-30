import { describe, expect, test } from "bun:test";
import { courseForPath, courseMinutes, dataVisualizationCourse, designSystemsCourse, hciCourse, requestableTopics } from "../apps/web/src/course/catalog";
import { systemModuleIds, systemRubricIds } from "../apps/web/src/course/design-systems/data";
import { emptySystemProgress, parseSystemProgress } from "../apps/web/src/course/design-systems/state";
import { exportSystemProject } from "../apps/web/src/course/design-systems/export";
import { createProgressBackup, emptyProgress, parseCourseProgress, readProgressBackup } from "../apps/web/src/course/progress-data";
import { courseProgressKey, loadCourseProgress, saveCourseProgress } from "../apps/web/src/course/progress-storage";
import { dayKey, recordActivity, weeklyDays } from "../apps/web/src/course/learning-state";

describe("design systems teaching and references", () => {
  const { modules, lessons, quiz, books, articles, designSystems: content } = designSystemsCourse.content;
  test("the complete course uses shared recall tools and its own project rather than HCI or chart activities", () => {
    expect(designSystemsCourse.status).toBe("available");
    expect(modules).toHaveLength(8);
    expect(lessons).toHaveLength(32);
    expect(courseMinutes(designSystemsCourse)).toBe(320);
    expect(quiz.practiceQuestions).toHaveLength(64);
    expect(new Set(quiz.practiceQuestions.map(({ id }) => id)).size).toBe(64);
    expect(courseForPath("/courses/design-systems/project")).toBe(designSystemsCourse);
    expect(designSystemsCourse.content.interaction).toBeUndefined();
    expect(designSystemsCourse.content.labs).toEqual({});
    expect(requestableTopics()).not.toContain("Design Systems");
    expect(new Set(lessons.map(({ id }) => id)).size).toBe(lessons.length);
    expect(content!.outputs.map(({ id }) => id)).toEqual([...systemModuleIds]);
    expect(content!.rubric.map(({ id }) => id)).toEqual([...systemRubricIds]);
  });
  test("every lesson has applied questions, recall, and resolvable optional sources", () => {
    const ids = new Set([...books, ...articles].map(({ id }) => id));
    expect(ids.size).toBe(books.length + articles.length);
    for (const module of modules) {
      expect(module.lessons).toHaveLength(4);
      for (const lesson of module.lessons) {
        expect(lesson.sections.length).toBeGreaterThanOrEqual(4);
        expect(lesson.questions).toHaveLength(2);
        for (const question of lesson.questions) {
          expect(new Set(question.options).size).toBe(3);
          expect(question.options[question.answer]).toBeTruthy();
          expect(question.explanation.length).toBeGreaterThan(70);
        }
        expect(lesson.practice).toContain("Allow");
        expect(lesson.flashcard.front.length).toBeGreaterThan(20);
        expect(lesson.flashcard.back.length).toBeGreaterThan(50);
        expect(lesson.reading.length).toBeGreaterThan(0);
        for (const reading of lesson.reading) {
          expect(ids.has(reading.source)).toBe(true);
          expect(reading.locator.length).toBeGreaterThan(15);
        }
      }
    }
  });
});

describe("system project persistence and course isolation", () => {
  test("module notes, self-checks, rubric, route, and meaningful activity survive a matched backup", () => {
    const progress = emptyProgress();
    progress.designSystems = { path: "own", notes: { charter: "A bounded booking pilot", delivery: "An inspection, not participant evidence." }, checks: ["charter"], ratings: { purpose: 2, inclusion: 1 } };
    progress.completed = [designSystemsCourse.content.lessons[0].id];
    progress.learning = recordActivity(progress.learning, dayKey(), "projects", "system-pilot");
    const restored = readProgressBackup(JSON.stringify(createProgressBackup(progress, designSystemsCourse)), designSystemsCourse);
    expect(restored.designSystems).toEqual(progress.designSystems);
    expect(restored.completed).toEqual(progress.completed);
    expect(weeklyDays(restored.learning, dayKey())).toBe(1);
    expect(() => readProgressBackup(JSON.stringify(createProgressBackup(progress, designSystemsCourse)), hciCourse)).toThrow();
    expect(parseCourseProgress(progress, hciCourse).designSystems).toEqual(emptySystemProgress());
    expect(parseCourseProgress(progress, dataVisualizationCourse).designSystems).toEqual(emptySystemProgress());
  });
  test("older v2 backups remain usable; malformed project fields cannot enter the saved record", () => {
    expect(parseSystemProgress(undefined)).toEqual(emptySystemProgress());
    const old = createProgressBackup(emptyProgress(), designSystemsCourse);
    const { designSystems: _unused, ...olderProgress } = old.progress;
    expect(readProgressBackup(JSON.stringify({ ...old, progress: olderProgress }), designSystemsCourse).designSystems).toEqual(emptySystemProgress());
    expect(parseSystemProgress({ path: "unknown", notes: { charter: "x".repeat(7000), foreign: "ignore", inventory: 9 }, checks: ["charter", "charter", "foreign"], ratings: { purpose: 9, patterns: 2, contracts: 1.5, inclusion: "3", foreign: 1 } })).toEqual({ path: "case", notes: { charter: "x".repeat(6000) }, checks: ["charter"], ratings: { patterns: 2 } });
    for (const value of [null, [], "bad", { notes: [], ratings: [], checks: {} }]) expect(parseSystemProgress(value)).toEqual(emptySystemProgress());
  });
  test("all three catalog courses save under independent keys", () => {
    const records = new Map<string, string>();
    const storage = { getItem: (key: string) => records.get(key) ?? null, setItem: (key: string, value: string) => { records.set(key, value); } };
    for (const course of [dataVisualizationCourse, hciCourse, designSystemsCourse]) {
      const progress = emptyProgress();
      progress.lastLesson = course.content.lessons[0].id;
      if (course === designSystemsCourse) progress.designSystems.notes.charter = "Keep this pilot";
      saveCourseProgress(storage, course, progress);
    }
    expect(new Set([dataVisualizationCourse, hciCourse, designSystemsCourse].map((course) => courseProgressKey(course.id))).size).toBe(3);
    expect(loadCourseProgress(storage, designSystemsCourse).progress.designSystems.notes.charter).toBe("Keep this pilot");
    expect(loadCourseProgress(storage, hciCourse).progress.designSystems).toEqual(emptySystemProgress());
    expect(loadCourseProgress(storage, dataVisualizationCourse).progress.lastLesson).toBe(dataVisualizationCourse.content.lessons[0].id);
  });
  test("readable project exports include all outputs and accurate evidence and rating labels", () => {
    const project = emptySystemProgress();
    project.notes.charter = "A useful bounded pilot";
    project.checks = ["charter"];
    project.ratings.purpose = 2;
    const text = exportSystemProject(project);
    expect(text).toContain("Common Ground is fictional");
    expect(text).toContain("A useful bounded pilot");
    expect(text).toContain("8. Delivery");
    expect(text).toContain("Purpose and scope: 2/3");
    expect(text).toContain("Self-review is not independent grading");
    expect(exportSystemProject({ ...project, path: "own" })).toContain("document permission, context, evidence sources, and limits");
  });
});
