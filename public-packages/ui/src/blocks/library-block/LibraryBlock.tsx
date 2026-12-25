import "./library-block.css";

import { Card } from "../../cards/card";
import { Section } from "../../section/section";
import { SectionHeading } from "../../section/section-heading";
import { cn } from "../../styles/cn";
import { previewMonoClass } from "../../theme/preview/preview-styles";
import type { LibraryBlockProps, LibraryWorkflow } from "./types";

function WorkflowCard({ action, description, eyebrow, note, title }: LibraryWorkflow) {
  return (
    <Card
      className="flex flex-col items-start gap-[1rem] rounded-[14px] border border-border bg-card p-[30px] [&_li]:leading-[1.8] [&_p]:leading-[1.8]"
      interaction="lift"
      layout="custom"
    >
      <span className={cn("text-[9px] tracking-[0.1em] text-muted-foreground", previewMonoClass)}>
        {eyebrow}
      </span>
      <h3 className="my-[20px] text-[1.6rem]">{title}</h3>
      <p>{description}</p>
      {action}
      {note && <p className="px-[20px] py-[12px] text-[12px] text-muted-foreground">{note}</p>}
    </Card>
  );
}

/** Introduce a library of building blocks: a headline count, the library and ways to start. */
export function LibraryBlock({
  title,
  headingId,
  eyebrow,
  accent,
  description,
  stat,
  workflows = [],
  children,
  className,
  ...props
}: LibraryBlockProps) {
  return (
    <Section
      aria-labelledby={headingId}
      className={cn("library-block py-[90px] max-[701px]:py-[55px]", className)}
      layout="landing"
      {...props}
    >
      <div className="grid grid-cols-[minmax(0,1.5fr)_minmax(0,0.7fr)] items-center gap-[48px] max-[701px]:grid-cols-[1fr] max-[701px]:gap-[24px]">
        <SectionHeading
          accent={accent}
          description={description}
          eyebrow={eyebrow}
          id={headingId}
          level={2}
          title={title}
          variant="landing"
        />
        <div className="border-l border-[color-mix(in_srgb,var(--primary)_40%,transparent)] pl-[32px] max-[701px]:pl-[20px]">
          <strong className="flex items-baseline gap-[16px] text-[length:clamp(64px,7vw,96px)] leading-none font-medium tracking-[-0.07em] text-primary">
            {stat.value}
            <span className="text-[14px] tracking-normal text-foreground">{stat.label}</span>
          </strong>
          <p className="mt-[16px] mb-[24px] max-w-[24ch] text-[18px] leading-[1.6] max-[701px]:my-[10px] max-[701px]:max-w-none max-[701px]:text-[15px]">
            {stat.note}
          </p>
          <span className="text-[9px] tracking-[0.12em] text-muted-foreground">{stat.caption}</span>
        </div>
      </div>
      {children}
      {workflows.length > 0 && (
        <div className="mt-[40px] grid grid-cols-[repeat(2,minmax(0,1fr))] gap-[24px] max-[701px]:grid-cols-[1fr]">
          {workflows.map(({ id, ...workflow }) => (
            <WorkflowCard id={id} key={id} {...workflow} />
          ))}
        </div>
      )}
    </Section>
  );
}
