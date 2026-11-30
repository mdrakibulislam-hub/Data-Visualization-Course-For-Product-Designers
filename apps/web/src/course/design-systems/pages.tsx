import { Button } from "@astryxdesign/core/Button";
import { CheckboxInput } from "@astryxdesign/core/CheckboxInput";
import { Heading } from "@astryxdesign/core/Heading";
import { HStack } from "@astryxdesign/core/HStack";
import { ProgressBar } from "@astryxdesign/core/ProgressBar";
import { RadioList, RadioListItem } from "@astryxdesign/core/RadioList";
import { Text } from "@astryxdesign/core/Text";
import { TextArea } from "@astryxdesign/core/TextArea";
import { TextInput } from "@astryxdesign/core/TextInput";
import { VStack } from "@astryxdesign/core/VStack";
import { useState } from "react";
import { courseLessonHref, coursePageHref } from "../catalog";
import { useCurrentCourse } from "../course-context";
import { useProgress } from "../progress";
import { exportSystemProject } from "./export";

export function SystemStudyPlanPage() {
  const course = useCurrentCourse();
  const content = course.content.designSystems!;
  const { progress } = useProgress();
  return <VStack className="course-wrap course-simple-page" gap={5}>
    <VStack as="header" gap={2}>
      <Heading level={1} className="course-display course-page-title">Your design systems study plan</Heading>
      <Text as="p" color="secondary">Eight modules. One small system that grows with you. Learn a decision, try it, then explain why it fits.</Text>
    </VStack>
    <VStack as="section" gap={2} aria-labelledby="system-pace">
      <Heading level={2} id="system-pace">A pace you can return to</Heading>
      <Text as="p">Try one module a week: four ten-minute lessons, 45–60 minutes making the project output, and 15 minutes of recall on another day. Allow about 5 hours 20 minutes for guided lessons, 6–8 hours for project work, and 2 hours for review. These are estimates; optional book reading is extra.</Text>
      <Text as="p">Session A: two lessons. Session B: two lessons and one earlier idea explained without notes. Session C: make the output, compare it with the self-check, and revise one thing. Missed a week? Resume the next unfinished module; you do not need to double the workload.</Text>
    </VStack>
    <VStack as="section" gap={2} aria-labelledby="system-paths">
      <Heading level={2} id="system-paths">Choose your starting point</Heading>
      <Text as="p">New to systems? Follow the order and use Common Ground, the supplied fictional case. Already designing products? Use a bounded flow you have permission to inspect. Experienced? Attempt each module decision before reading, then use the stretch task to challenge your approach. All routes share the same outcomes.</Text>
      <Text as="p" color="secondary">Paper, a design tool, or code all work. No paid software, book purchase, coding background, or live research participants are required. Explain which behavior your artifact represents and which behavior it actually implements.</Text>
      <HStack gap={2} wrap="wrap"><Button label="Open your project workspace" href={coursePageHref(course, "project")} variant="primary" /><Button label="Look up a term" href={coursePageHref(course, "glossary")} /></HStack>
    </VStack>
    <VStack as="section" gap={0} aria-label="Weekly module plan">
      {content.outputs.map((output, index) => {
        const module = course.content.modules[index];
        const completed = module.lessons.filter(({ id }) => progress.completed.includes(id)).length;
        return <VStack as="section" key={output.id} className="learning-setting" gap={3}>
          <VStack gap={1}>
            <Text as="p" type="supporting" color="secondary">Week {index + 1} · {completed} of {module.lessons.length} lessons completed</Text>
            <Heading level={2}>{module.title}</Heading>
            <Text as="p">{output.output}</Text>
          </VStack>
          <Text as="p" color="secondary">{output.prompt}</Text>
          <Text as="p"><strong>Check your output:</strong> {output.checks}</Text>
          <details><summary>Try a stretch task</summary><Text as="p">{output.stretch}</Text></details>
          <HStack gap={2} wrap="wrap"><Button label={`Start module ${index + 1}`} href={courseLessonHref(course, module.lessons[0].id)} /><Button label={`Work on ${output.title.toLowerCase()}`} href={`${coursePageHref(course, "project")}#${output.id}`} /></HStack>
        </VStack>;
      })}
    </VStack>
    <VStack as="section" gap={2} aria-labelledby="system-recall">
      <Heading level={2} id="system-recall">Keep the ideas useful</Heading>
      <Text as="p">On a later day, use the flashcards and explain each answer in your own words. The quizzes revisit the lesson scenarios; they are practice, not an independent final exam. For transfer, defend a reuse decision on a new task. Lesson completion, recall, and project self-review tell you different things.</Text>
      <HStack gap={2} wrap="wrap"><Button label="Review flashcards" href={coursePageHref(course, "review")} /><Button label="Practise scenarios" href={coursePageHref(course, "quizzes")} /></HStack>
    </VStack>
  </VStack>;
}

export function SystemProjectPage() {
  const course = useCurrentCourse();
  const content = course.content.designSystems!;
  const { progress, canSave, updateSystemProject } = useProgress();
  const project = progress.designSystems;
  const [exportMessage, setExportMessage] = useState("");
  function download() {
    try {
      const url = URL.createObjectURL(new Blob([exportSystemProject(project)], { type: "text/markdown;charset=utf-8" }));
      const anchor = document.createElement("a");
      anchor.href = url; anchor.download = "design-systems-project.md"; anchor.click();
      window.setTimeout(() => URL.revokeObjectURL(url), 1000);
      setExportMessage("Project notes downloaded. For a restorable course backup, use Preferences.");
    } catch { setExportMessage("The download could not start. You can copy your notes or export a course backup from Preferences."); }
  }
  return <VStack className="course-wrap course-simple-page" gap={5}>
    <VStack as="header" gap={2}>
      <Heading level={1} className="course-display course-page-title">Your design systems project</Heading>
      <Text as="p" color="secondary">Build a small system through eight outputs. Save decisions and artifact links here; keep private product data out of your notes.</Text>
    </VStack>
    <Text as="p" role="status">{canSave ? "Notes and self-checks are saved in this browser. Export a backup from Preferences to keep a restorable copy." : "This browser is not saving progress. Your work remains in this tab; download notes or export a backup before leaving."}</Text>
    <RadioList label="Project route" value={project.path} onChange={(value) => updateSystemProject((previous) => ({ ...previous, path: value === "own" ? "own" : "case" }))}>
      <RadioListItem label="Guided case · use the fictional Common Ground service" value="case" />
      <RadioListItem label="Own product · use a flow you have permission to inspect" value="own" />
    </RadioList>
    {project.path === "case" ? <VStack as="section" gap={2} aria-labelledby="system-case">
      <Heading level={2} id="system-case">{content.case.title}</Heading>
      <Text as="p">{content.case.brief}</Text>
      <details><summary>Read the supplied fictional facts</summary><VStack as="ul" gap={2} paddingBlock={2}>{content.case.facts.map((fact) => <VStack as="li" key={fact} gap={0}><Text as="p">{fact}</Text></VStack>)}</VStack></details>
      <Text as="p" color="secondary">These are teaching facts, not observations of real people. A walkthrough of your prototype is inspection, not participant testing.</Text>
    </VStack> : <VStack as="section" gap={2}>
      <Heading level={2}>Bound your own product case</Heading>
      <Text as="p">Choose one flow and two candidate shared parts. Record audience, constraints, permission, non-goals, and evidence sources in Charter. Remove private information. Real participant work needs appropriate consent and clear reporting of conditions and limits; it is optional.</Text>
    </VStack>}
    <Text as="p">In each note, distinguish predictions, supplied fictional facts, inspection findings, and participant observations. Both routes keep the same notes when you switch; update the evidence labels if your case changes.</Text>
    <ProgressBar label="Module outputs self-checked" value={project.checks.length} max={content.outputs.length} hasValueLabel formatValueLabel={(value, max) => `${value} of ${max}`} />
    <HStack gap={2} wrap="wrap"><Button label="Download project notes" onClick={download} /><Button label="Open course backup settings" href={coursePageHref(course, "preferences")} /></HStack>
    {exportMessage && <Text as="p" role="status">{exportMessage}</Text>}
    <HStack as="nav" aria-label="Project outputs" gap={3} wrap="wrap">{content.outputs.map((output) => <Button key={output.id} label={output.title} href={`#${output.id}`} variant="ghost" size="sm" />)}</HStack>
    {content.outputs.map((output, index) => <VStack as="section" id={output.id} key={output.id} className="learning-setting" gap={3}>
      <VStack gap={1}><Text as="p" type="supporting" color="secondary">Module {index + 1}</Text><Heading level={2}>{output.title}</Heading><Text as="p">{output.prompt}</Text></VStack>
      <details><summary>Compare with a worked example</summary><Text as="p">{output.example}</Text></details>
      <TextArea label={`${output.title} notes and artifact links`} rows={7} value={project.notes[output.id] ?? ""} maxLength={6000} htmlMaxLength={6000} onChange={(note) => updateSystemProject((previous) => ({ ...previous, notes: { ...previous.notes, [output.id]: note } }))} />
      <Text as="p" color="secondary">{output.checks}</Text>
      <CheckboxInput label={`I reviewed my ${output.title.toLowerCase()} output against this self-check`} value={project.checks.includes(output.id)} onChange={(checked) => updateSystemProject((previous) => ({ ...previous, checks: checked ? [...new Set([...previous.checks, output.id])] : previous.checks.filter((id) => id !== output.id) }))} />
      <Button label={`Revisit module ${index + 1}`} href={courseLessonHref(course, course.content.modules[index].lessons[0].id)} />
    </VStack>)}
    <VStack as="section" gap={3} aria-labelledby="system-transfer">
      <Heading level={2} id="system-transfer">Try a new case</Heading>
      <Text as="p">{content.case.transfer}</Text>
      <Text as="p" color="secondary">Add the response to Delivery. Explain your reasoning before comparing it with the final lesson.</Text>
    </VStack>
    <VStack as="section" gap={4} aria-labelledby="system-rubric">
      <VStack gap={2}><Heading level={2} id="system-rubric">Self-review rubric</Heading><Text as="p">0 missing · 1 stated · 2 supported by an artifact · 3 supported with reasoning and limits. Self-review is not independent grading. A checked output or high quiz score does not certify professional competence.</Text></VStack>
      {content.rubric.map(({ id, title, criterion }) => <RadioList key={id} label={title} description={criterion} value={project.ratings[id] === undefined ? "unrated" : String(project.ratings[id])} onChange={(value) => updateSystemProject((previous) => {
        const ratings = { ...previous.ratings };
        if (value === "unrated") delete ratings[id]; else ratings[id] = Number(value);
        return { ...previous, ratings };
      })}>
        <RadioListItem label="Not rated yet" value="unrated" />
        <RadioListItem label="0 · Missing" value="0" /><RadioListItem label="1 · Stated" value="1" /><RadioListItem label="2 · Supported by an artifact" value="2" /><RadioListItem label="3 · Supported with reasoning and limits" value="3" />
      </RadioList>)}
    </VStack>
  </VStack>;
}

export function SystemGlossaryPage() {
  const course = useCurrentCourse();
  const [query, setQuery] = useState("");
  const entries = [...course.content.designSystems!.glossary].sort((a, b) => a.term.localeCompare(b.term)).filter((entry) => `${entry.term} ${entry.meaning} ${entry.example}`.toLocaleLowerCase().includes(query.trim().toLocaleLowerCase()));
  return <VStack className="course-wrap course-simple-page" gap={5}>
    <VStack as="header" gap={2}><Heading level={1} className="course-display course-page-title">Design systems in plain words</Heading><Text as="p" color="secondary">A short meaning and an example you can use in a design conversation.</Text></VStack>
    <TextInput label="Search terms and examples" type="search" value={query} onChange={setQuery} hasClear />
    <Text as="p" role="status">{entries.length} {entries.length === 1 ? "term" : "terms"}</Text>
    <VStack gap={0}>{entries.map((entry) => <VStack as="section" key={entry.term} className="learning-setting" gap={2}><Heading level={2}>{entry.term}</Heading><Text as="p">{entry.meaning}</Text><Text as="p" color="secondary">{entry.example}</Text></VStack>)}</VStack>
    {!entries.length && <VStack gap={2}><Text as="p">No matching term. Try another word or clear the search.</Text><Button label="Clear search" onClick={() => setQuery("")} /></VStack>}
  </VStack>;
}
