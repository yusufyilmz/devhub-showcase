import { useId } from "react";

import { Card } from "../../../cards";
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "../../../core/accordion";
import { SectionHeading } from "../../../typography/section-heading/SectionHeading";

export type SkillsRenderersProps = {
  title: string;
  renderer: "cards" | "list" | "accordion";
  groups: readonly { id: string; title: string; description: string }[];
};

export function SkillsRenderers({ title, renderer, groups }: SkillsRenderersProps) {
  const titleId = useId();
  return (
    <section aria-labelledby={titleId} className="@container grid min-w-0 gap-md text-foreground">
      <SectionHeading id={titleId} level={2} title={title} />
      {renderer === "accordion" ? (
        <Accordion collapsible defaultValue={groups[0]?.id} type="single">
          {groups.map((group) => (
            <AccordionItem key={group.id} value={group.id}>
              <AccordionTrigger>{group.title}</AccordionTrigger>
              <AccordionContent>{group.description}</AccordionContent>
            </AccordionItem>
          ))}
        </Accordion>
      ) : (
        <ul
          className={
            renderer === "cards"
              ? "m-0 grid list-none gap-sm p-0 @min-[42rem]:grid-cols-4"
              : "m-0 grid list-none divide-y divide-border p-0"
          }
        >
          {groups.map((group) => (
            <li className="min-w-0" key={group.id}>
              {renderer === "cards" ? (
                <Card
                  className="h-full min-w-0 gap-s p-md"
                  interaction="static"
                  layout="plain"
                  surface="portfolio"
                >
                  <h3 className="text-base font-semibold">{group.title}</h3>
                  <p className="text-sm text-muted-foreground">{group.description}</p>
                </Card>
              ) : (
                <div className="grid gap-s py-md">
                  <h3 className="text-base font-semibold">{group.title}</h3>
                  <p className="text-sm text-muted-foreground">{group.description}</p>
                </div>
              )}
            </li>
          ))}
        </ul>
      )}
    </section>
  );
}
