/// <reference types="bun" />
import { expect, test } from "bun:test";
import { renderToString } from "react-dom/server";
import { createMemoryHistory, createRootRoute, createRoute, createRouter, Outlet, RouterProvider } from "@tanstack/react-router";
import { ThemeProvider } from "../src/components/theme-provider";
import { CurrentCourseProvider } from "../src/course/course-context";
import { designSystemsCourse } from "../src/course/catalog";
import { ProgressProvider } from "../src/course/progress";
import { LessonReader } from "../src/course/lesson-reader";
import { SystemGlossaryPage, SystemProjectPage, SystemStudyPlanPage } from "../src/course/design-systems/pages";
import { supportsCoursePage } from "../src/routes/courses.$courseId.$page";
import { QuizzesPage } from "../src/routes/quizzes";

async function renderPage(component: () => React.ReactNode) {
  const root = createRootRoute({ component: () => <ThemeProvider><CurrentCourseProvider course={designSystemsCourse}><ProgressProvider><Outlet /></ProgressProvider></CurrentCourseProvider></ThemeProvider> });
  const page = createRoute({ getParentRoute: () => root, path: "/", component });
  const router = createRouter({ routeTree: root.addChildren([page]), history: createMemoryHistory({ initialEntries: ["/"] }) });
  await router.load();
  return renderToString(<RouterProvider router={router} />).replace(/<!--.*?-->/g, "");
}

test("system lessons connect to the correct module workspace and resolve book titles", async () => {
  for (const [index, module] of designSystemsCourse.content.modules.entries()) {
    const lesson = designSystemsCourse.content.lessons.find(({ id }) => id === module.lessons[0].id)!;
    const html = await renderPage(() => <LessonReader lesson={lesson} />);
    expect(html).toContain(`/courses/design-systems/project#${designSystemsCourse.content.designSystems!.outputs[index].id}`);
    expect(html).toContain("Add to your system project");
    expect(html).not.toContain("Try the chart");
    expect(html).not.toContain("Open your capstone workspace");
    expect(html).toContain("Further reading");
  }
});

test("study plan, workspace, glossary, and quiz copy are specific to systems", async () => {
  const plan = await renderPage(SystemStudyPlanPage);
  expect(plan).toContain("Week 8");
  expect(plan).toContain("45–60 minutes");
  expect(plan).toContain("Try a stretch task");
  const project = await renderPage(SystemProjectPage);
  expect(project).toContain("Common Ground workshop booking");
  expect(project).toContain("Charter notes and artifact links");
  expect(project).toContain("Delivery notes and artifact links");
  expect(project).toContain("Self-review rubric");
  expect(project).toContain("not observations of real people");
  expect(await renderPage(SystemGlossaryPage)).toContain("Semantic token");
  const quizzes = await renderPage(QuizzesPage);
  expect(quizzes).toContain("design-system decisions");
  expect(quizzes).not.toContain("chart decisions");
});

test("course-specific routes reject unrelated activities and missing courses", () => {
  for (const page of ["study-plan", "project", "glossary", "review", "quizzes", "preferences", "sources"]) expect(supportsCoursePage("design-systems", page)).toBe(true);
  expect(supportsCoursePage("design-systems", "practice")).toBe(false);
  expect(supportsCoursePage("human-computer-interaction", "study-plan")).toBe(false);
  expect(supportsCoursePage("human-computer-interaction", "project")).toBe(true);
  expect(supportsCoursePage("data-visualization", "project")).toBe(false);
  expect(supportsCoursePage("unknown", "review")).toBe(false);
  expect(supportsCoursePage("design-systems", "unknown")).toBe(false);
});

test("the systems preview animates without header controls and retains an accessible specimen", async () => {
  const { OverviewSystem } = await import("../src/course/overview-system");
  for (const isPreview of [true, false]) {
    const html = await renderPage(() => <OverviewSystem isPreview={isPreview} />);
    expect(html).not.toContain('aria-label="Change shared color"');
    expect(html).not.toContain('aria-label="Change component corners"');
    expect(html).not.toContain("shared style animation");
    expect(html).not.toContain("SHARED STYLES");
    expect(html).toContain('Terracotta shared accent with soft corners');
    expect(html.includes("One change. Every component.")).toBe(!isPreview);
  }
});
