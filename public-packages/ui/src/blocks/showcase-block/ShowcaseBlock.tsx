import { Section } from "../../sections/core/section";
import { SectionHeading } from "../../sections/core/section-heading";
import { cn } from "../../styles/cn";
import { ShowcaseCarousel } from "./ShowcaseCarousel";
import type { ShowcaseBlockProps } from "./types";

/** Introduce example websites and let the visitor page through them. */
export function ShowcaseBlock({
  title,
  headingId,
  eyebrow,
  accent,
  description,
  items,
  labels,
  className,
  ...props
}: ShowcaseBlockProps) {
  return (
    <Section
      aria-labelledby={headingId}
      className={cn("py-[5rem]", className)}
      layout="landing"
      {...props}
    >
      <SectionHeading
        accent={accent}
        className="mb-lg"
        description={description}
        eyebrow={eyebrow}
        id={headingId}
        layout="responsive"
        level={2}
        title={title}
        variant="landing"
      />
      <ShowcaseCarousel items={items} labels={labels} />
    </Section>
  );
}
