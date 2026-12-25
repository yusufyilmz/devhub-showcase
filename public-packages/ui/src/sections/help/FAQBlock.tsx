import { cn } from "cn";

import { FAQList } from "../../collections/faq-list";
import { Section } from "../../section/section";
import { SectionAccordion } from "../../section/section-accordion";
import { SectionHeading } from "../../section/section-heading";
import type { FAQBlockProps } from "./faq-types";

const faqLayouts = {
  "faq-reversed": {
    intro: "min-w-0 md:col-start-2 md:row-start-1",
    list: "min-w-0 md:col-start-1 md:row-start-1",
    wrapper: "grid min-w-0 items-start gap-lg md:grid-cols-[minmax(0,3fr)_minmax(0,2fr)] md:gap-xl",
  },
  "faq-stacked": {
    intro: "mx-auto max-w-prose text-center",
    list: "min-w-0",
    wrapper: "mx-auto grid min-w-0 max-w-3xl gap-lg",
  },
  standard: {
    intro: "min-w-0",
    list: "min-w-0",
    wrapper: "grid min-w-0 items-start gap-lg md:grid-cols-[minmax(0,2fr)_minmax(0,3fr)] md:gap-xl",
  },
} as const;

const landingClass =
  "my-[110px] grid grid-cols-[1fr_1.15fr] gap-[70px] border-t border-border pt-[65px] pb-0 max-[1001px]:gap-[40px] max-[761px]:my-[65px] max-[761px]:grid-cols-[1fr] max-[761px]:gap-[28px] max-[761px]:pt-[45px]";

export function FAQBlock(props: FAQBlockProps) {
  return props.variant === "landing" ? <LandingFAQ {...props} /> : <StandardFAQ {...props} />;
}

function LandingFAQ({
  title,
  headingId,
  eyebrow,
  description,
  accent,
  items,
  variant: _variant,
  layout: _layout,
  className,
  ...props
}: FAQBlockProps) {
  return (
    <Section
      aria-labelledby={headingId}
      className={cn(landingClass, className)}
      layout="landing"
      {...props}
    >
      <SectionHeading
        accent={accent}
        description={description}
        eyebrow={eyebrow}
        id={headingId}
        level={2}
        title={title}
        variant="landing"
      />
      <FAQList
        items={items.map(({ id, title: question, content }) => ({
          answer: content,
          id,
          question,
        }))}
      />
    </Section>
  );
}

function StandardFAQ({
  title,
  headingId,
  eyebrow,
  description,
  items,
  accent: _accent,
  variant: _variant,
  layout,
  className,
  ...props
}: FAQBlockProps) {
  const classes = faqLayouts[layout ?? "standard"];
  return (
    <Section
      aria-labelledby={headingId}
      className={cn(classes.wrapper, className)}
      layout="custom"
      {...props}
    >
      <div className={classes.intro}>
        {eyebrow && <p className="text-sm font-semibold text-primary">{eyebrow}</p>}
        <h2
          className="m-0 text-balance text-2xl font-semibold leading-tight tracking-tight sm:text-3xl"
          id={headingId}
        >
          {title}
        </h2>
        {description && <p className="mt-s leading-relaxed text-muted-foreground">{description}</p>}
      </div>
      {items.length > 0 && (
        <div className={classes.list}>
          <SectionAccordion
            items={items}
            label={typeof title === "string" ? title : "Common questions"}
          />
        </div>
      )}
    </Section>
  );
}
