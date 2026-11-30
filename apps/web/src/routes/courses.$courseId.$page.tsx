import { createFileRoute, notFound } from "@tanstack/react-router";
import { Flashcards } from "./review";
import { QuizzesPage } from "./quizzes";
import { PreferencesPage } from "./preferences";
import { SourcesPage } from "./sources";
import { HciGlossaryPage, HciProjectPage, InteractionPracticePage } from "@/course/hci/pages";
import { findCourse } from "@/course/catalog";
import type { HciProjectId } from "@/course/hci/state";
import { SystemGlossaryPage, SystemProjectPage, SystemStudyPlanPage } from "@/course/design-systems/pages";
import { useCurrentCourse } from "@/course/course-context";

const pages = { review: Flashcards, quizzes: QuizzesPage, preferences: PreferencesPage, sources: SourcesPage, practice: InteractionPracticePage, project: HciProjectPage, glossary: HciGlossaryPage, "study-plan": SystemStudyPlanPage };
const titles = { review: "Flashcards", quizzes: "Quizzes", preferences: "Preferences", sources: "Credits", practice: "Interaction lab", project: "Course project", glossary: "Course glossary", "study-plan": "Study plan" };

export function supportsCoursePage(courseId: string, page: string) {
  const course = findCourse(courseId);
  if (!course || course.status !== "available" || !Object.hasOwn(pages, page)) return false;
  if (page === "study-plan") return Boolean(course.content.designSystems);
  if (page === "practice") return Boolean(course.content.interaction);
  if (page === "project" || page === "glossary") return Boolean(course.content.interaction || course.content.designSystems);
  return true;
}
export const Route = createFileRoute("/courses/$courseId/$page")({
  validateSearch: (search: Record<string, unknown>): { project?: HciProjectId; experiment?: string } => ({
    project: search.project === "permissions" ? "permissions" : search.project === "appointment" ? "appointment" : undefined,
    experiment: typeof search.experiment === "string" && search.experiment.length < 50 ? search.experiment : undefined,
  }),
  loader: ({ params }) => {
    if (!supportsCoursePage(params.courseId, params.page)) throw notFound();
  },
  head: ({ params }) => ({ meta: [{ title: `${titles[params.page as keyof typeof titles] ?? "Course"} · Graphnotes` }] }),
  component: CoursePage,
});
function CoursePage() {
  const { page } = Route.useParams();
  const course = useCurrentCourse();
  const Component = course.content.designSystems && page === "project" ? SystemProjectPage
    : course.content.designSystems && page === "glossary" ? SystemGlossaryPage
    : pages[page as keyof typeof pages];
  return <Component key={page} />;
}
