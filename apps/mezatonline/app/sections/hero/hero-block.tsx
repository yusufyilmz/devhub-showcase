import type { ComponentProps, ReactNode } from "react";

import { cn } from "cn";

import { landingEyebrowClassName } from "../shared/landing-layout";
import {
  heroActionsClassName,
  heroDescriptionClassName,
  heroNotesClassName,
  heroShellClassName,
  heroTitleClassName,
} from "./hero-layout";

export type HeroBlockProps = Omit<ComponentProps<"section">, "title"> & {
  actions?: ReactNode;
  description?: ReactNode;
  eyebrow?: ReactNode;
  headingId: string;
  headingLevel?: "h1" | "h2";
  notes?: ReactNode;
  title: ReactNode;
  variant?: "landing" | "standard";
  visual?: ReactNode;
};

export function HeroBlock({
  title,
  headingId,
  headingLevel = "h2",
  eyebrow,
  description,
  actions,
  notes,
  visual,
  variant = "standard",
  className,
  children,
  ...props
}: HeroBlockProps) {
  const landing = variant === "landing";

  return (
    <section
      aria-labelledby={headingId}
      className={cn(
        landing
          ? heroShellClassName
          : "grid min-w-0 items-center gap-8 md:grid-cols-[minmax(0,1.1fr)_minmax(0,1fr)] md:gap-10",
        className,
      )}
      {...props}
    >
      <HeroBlockCopy
        actions={actions}
        description={description}
        eyebrow={eyebrow}
        headingId={headingId}
        headingLevel={headingLevel}
        landing={landing}
        notes={notes}
        title={title}
      />
      {visual ? <div className="min-w-0">{visual}</div> : null}
      {children}
    </section>
  );
}

function HeroBlockCopy({
  actions,
  description,
  eyebrow,
  headingId,
  headingLevel = "h2",
  landing,
  notes,
  title,
}: Pick<
  HeroBlockProps,
  "actions" | "description" | "eyebrow" | "headingId" | "headingLevel" | "notes" | "title"
> & {
  landing: boolean;
}) {
  const Heading = headingLevel;
  return (
    <div className={cn(landing ? "grid min-w-0 gap-4" : "grid min-w-0 gap-5")}>
      {eyebrow ? (
        <p className={landing ? landingEyebrowClassName : "text-sm font-semibold text-primary"}>
          {eyebrow}
        </p>
      ) : null}
      <Heading
        className={
          landing
            ? heroTitleClassName
            : "m-0 text-balance text-3xl font-semibold sm:text-4xl lg:text-5xl"
        }
        id={headingId}
      >
        {title}
      </Heading>
      {description ? (
        <p
          className={
            landing
              ? heroDescriptionClassName
              : "m-0 max-w-prose leading-relaxed text-muted-foreground"
          }
        >
          {description}
        </p>
      ) : null}
      {actions ? (
        <div className={landing ? heroActionsClassName : "flex flex-wrap items-center gap-3"}>
          {actions}
        </div>
      ) : null}
      {notes ? (
        <div className={landing ? heroNotesClassName : "text-sm text-muted-foreground"}>
          {notes}
        </div>
      ) : null}
    </div>
  );
}
