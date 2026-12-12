import { useId } from "react";

import { Accordion } from "../../../core/accordion";
import { SectionHeading } from "../../../typography";
import { ChapterRow } from "./ChapterRow";

type Lesson = { id: string; number: string; title: string; body: string };
export function Curriculum({
  title,
  description,
  eyebrow,
  lessons,
  defaultOpen,
}: {
  title: string;
  description?: string;
  eyebrow?: string;
  lessons: readonly Lesson[];
  defaultOpen?: readonly string[];
}) {
  const headingId = useId();
  return (
    <section
      aria-labelledby={headingId}
      className="@container grid min-w-0 gap-lg bg-background px-md py-xl text-foreground sm:px-xl"
    >
      <SectionHeading
        description={description}
        eyebrow={eyebrow}
        id={headingId}
        level={2}
        title={title}
        variant="display"
      />
      <Accordion defaultValue={defaultOpen ? [...defaultOpen] : []} type="multiple">
        {lessons.map((lesson) => (
          <ChapterRow
            body={lesson.body}
            key={lesson.id}
            number={lesson.number}
            title={lesson.title}
            value={lesson.id}
          />
        ))}
      </Accordion>
    </section>
  );
}
