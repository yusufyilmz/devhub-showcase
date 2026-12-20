import type { ReactNode } from "react";

import type { PageForgeDevice, PageForgeSectionNode } from "@internal/types/page";
import { CodeBlock } from "@mydevstudio/ui/code-block";
import { KeyValue } from "@mydevstudio/ui/key-value";
import { MetricCard } from "@mydevstudio/ui/metric-card";
import { Timeline, TimelineItem } from "@mydevstudio/ui/timeline";

import { ResponsiveMilestones } from "./ResponsiveMilestones";
import { visibilityClasses } from "./visibility";

type CardNode = Extract<PageForgeSectionNode, { kind: "card" }>;
type Collection = Extract<PageForgeSectionNode, { kind: "group" }>["collection"];
type Copy = { title?: string; description?: string; body: ReactNode };

function paragraph(body?: string) {
  return body && <p className="whitespace-pre-wrap">{body}</p>;
}

// Only an explicit, trailing code fence in authored text is a copyable sample.
function stepText(body: string, title: string) {
  const sample = /(?:^|\n\n)```([a-z0-9_+.#-]{0,40})\n([\s\S]+)\n```$/i.exec(body);
  if (!sample?.[2] || sample[2].includes("```")) return paragraph(body);
  return (
    <div className="grid gap-sm">
      {paragraph(body.slice(0, sample.index))}
      <CodeBlock aria-label={title} copyable data-language={sample[1] || undefined}>
        {sample[2]}
      </CodeBlock>
    </div>
  );
}

// Return the card slots only. Its identity, theme, image, actions and editing tools stay with the host.
export function semanticCopy(
  node: CardNode,
  collection: Collection,
  title: string,
  body: string,
): Copy {
  const description = node.card?.showDescription === false ? undefined : node.description;
  if (node.card?.showBody === false) return { body: null, description, title };
  if (collection === "quotes" && body)
    return {
      body: (
        <figure className="grid gap-sm">
          <blockquote className="text-base leading-relaxed">{paragraph(body)}</blockquote>
          <figcaption className="grid gap-xs not-italic">
            <strong>{title}</strong>
            {description && <span className="text-muted-foreground">{description}</span>}
          </figcaption>
        </figure>
      ),
    };
  if (collection === "facts")
    return {
      body: (
        <dl>
          <KeyValue
            label={title}
            value={
              <>
                {description}
                {paragraph(body)}
              </>
            }
          />
        </dl>
      ),
    };
  if (collection === "metrics" && description)
    return {
      body: (
        <div className="grid gap-xs" data-source="authored">
          <MetricCard
            className="max-w-none rounded-none border-0 bg-transparent p-0 text-inherit shadow-none"
            label={title}
            value={description}
            view="compact"
          />
          {paragraph(body)}
        </div>
      ),
    };
  return {
    body: collection === "steps" && !node.binding ? stepText(body, title) : paragraph(body),
    description,
    title,
  };
}

type OrderedProps = {
  children: ReactNode[];
  device?: PageForgeDevice;
  label: string;
  layout: "steps" | "timeline";
  nodes: readonly PageForgeSectionNode[];
};

// Keep the full editable card under its own list marker. CSS numbering skips hidden entries.
export function OrderedCards({ children, device, label, layout, nodes }: OrderedProps) {
  // A copied card can carry the original flag. Expose one current step at most.
  const marked = nodes.filter((node) => node.kind === "card" && node.current);
  const current = marked[0];
  if (!device && layout === "timeline" && marked.length > 1 && current?.visibility) {
    const milestones = nodes.map((node) => ({
      current: node.kind === "card" && !!node.current,
      id: node.id,
      visibility: node.visibility,
    }));
    return (
      <Timeline aria-label={label} data-renderer={layout}>
        <ResponsiveMilestones milestones={milestones}>{children}</ResponsiveMilestones>
      </Timeline>
    );
  }
  return (
    <Timeline
      aria-label={label}
      className={
        layout === "steps"
          ? "grid list-decimal gap-(--track-gap) ps-(--spacing-lg) marker:font-semibold marker:text-primary"
          : undefined
      }
      data-renderer={layout}
    >
      {nodes.map(({ id, visibility }, index) => {
        const className = visibilityClasses(device, visibility);
        return layout === "timeline" ? (
          <TimelineItem className={className} current={current?.id === id} key={id}>
            {children[index]}
          </TimelineItem>
        ) : (
          <li className={className} key={id}>
            {children[index]}
          </li>
        );
      })}
    </Timeline>
  );
}
