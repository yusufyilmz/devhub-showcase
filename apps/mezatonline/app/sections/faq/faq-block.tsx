import type { ComponentProps, ReactNode } from "react";

import { cn } from "cn";

import { RevealCard, type RevealCardLabels } from "../../components/reveal-card";
import type { SectionItem } from "../section/types";
import {
  landingContainerClassName,
  landingEyebrowClassName,
  landingSectionIntroClassName,
} from "../shared/landing-layout";
import { faqGridClassName } from "./faq-layout";

export type FAQBlockProps = Omit<ComponentProps<"section">, "title"> & {
  description?: ReactNode;
  eyebrow?: ReactNode;
  headingId: string;
  items: readonly SectionItem[];
  revealLabels?: RevealCardLabels;
  title: ReactNode;
  variant?: "landing" | "standard";
};

export function FAQBlock({
  title,
  headingId,
  eyebrow,
  description,
  items,
  revealLabels,
  variant = "standard",
  className,
  ...props
}: FAQBlockProps) {
  const landing = variant === "landing";

  return (
    <section
      aria-labelledby={headingId}
      className={cn(
        landing ? cn(landingContainerClassName, faqGridClassName) : faqGridClassName,
        className,
      )}
      {...props}
    >
      <div className={landing ? landingSectionIntroClassName : "min-w-0 grid gap-3"}>
        {eyebrow ? (
          <p className={landing ? landingEyebrowClassName : "text-sm font-semibold text-primary"}>
            {eyebrow}
          </p>
        ) : null}
        <h2
          className={
            landing
              ? "m-0 font-display text-balance text-3xl font-medium tracking-tight sm:text-4xl [&_span]:text-primary"
              : "m-0 text-balance text-2xl font-semibold tracking-tight sm:text-3xl"
          }
          id={headingId}
        >
          {title}
        </h2>
        {description ? (
          <p className="leading-relaxed text-muted-foreground">{description}</p>
        ) : null}
      </div>
      {items.length > 0 ? (
        <ul className="m-0 grid list-none gap-4 p-0">
          {items.map((item) => (
            <li key={item.id}>
              <RevealCard
                className="[&>article]:py-3 sm:[&>article]:py-4"
                heading={
                  <h3 className="m-0 font-display text-xl font-medium tracking-tight">
                    {item.title}
                  </h3>
                }
                labels={revealLabels}
                title={item.title}
              >
                <div className="text-sm leading-relaxed text-muted-foreground">{item.content}</div>
              </RevealCard>
            </li>
          ))}
        </ul>
      ) : null}
    </section>
  );
}
