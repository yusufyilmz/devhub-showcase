import type { ComponentProps, ReactNode } from "react";

import { cn } from "@shared/theme/cn";

import { Typography } from "../../typography/typography";

export type CardToolsState = "rest" | "hover";

export type CardTool = {
  /** Icon from the icon library. It is decorative; `label` names the tool. */
  icon: ReactNode;
  /** Accessible name. Always required, even for icons that only lift. */
  label: string;
  /** Optional link to the tool. A linked tool is reachable by keyboard. */
  href?: string;
};

export type CardToolsProps = Omit<ComponentProps<"article">, "title"> & {
  /** Figma `state`. `hover` holds the lift for previews, like the pointer does. */
  state?: CardToolsState;
  /** Figma `Title`. */
  title: ReactNode;
  /** Figma `Description`. */
  description?: ReactNode;
  /** The tools to show as a row of icons. */
  tools: CardTool[];
};

const tileClass =
  "flex size-9 items-center justify-center rounded-md border border-border/75 bg-card text-foreground";

/**
 * Titled card with a row of tool icons. The icons lift when the card is hovered or a tool is
 * focused, so keyboard users get the same cue as pointer users.
 */
export function CardTools({
  className,
  description,
  state = "rest",
  title,
  tools,
  ...props
}: CardToolsProps) {
  const iconClass = cn(
    "flex motion-safe:transition-transform motion-duration-fast [--tool-lift:calc(-1*var(--spacing)*var(--motion-scale,1))]",
    "motion-safe:[@media(hover:hover)_and_(pointer:fine)]:group-hover:translate-y-(--tool-lift) motion-safe:group-focus-within:translate-y-(--tool-lift)",
    state === "hover" && "motion-safe:translate-y-(--tool-lift)",
  );

  return (
    <article
      className={cn(
        "group flex min-w-0 flex-col gap-s rounded-md border border-border/75 bg-card p-md text-card-foreground shadow-md",
        className,
      )}
      data-slot="card-tools"
      data-state={state}
      {...props}
    >
      <ul className="flex flex-wrap items-center gap-s p-s">
        {tools.map((tool) => (
          <li key={tool.label}>
            {tool.href ? (
              <a
                className={cn(tileClass, "focus-visible:outline-2 focus-visible:outline-ring")}
                href={tool.href}
              >
                <span aria-hidden className={iconClass}>
                  {tool.icon}
                </span>
                <span className="sr-only">{tool.label}</span>
              </a>
            ) : (
              <span aria-label={tool.label} className={tileClass} role="img">
                <span aria-hidden className={iconClass}>
                  {tool.icon}
                </span>
              </span>
            )}
          </li>
        ))}
      </ul>
      <header className="flex min-w-0 flex-col gap-s">
        <Typography as="h3" className="text-base font-semibold leading-5" variant="inherit">
          {title}
        </Typography>
        {description ? (
          <Typography as="p" className="text-sm leading-5 text-muted-foreground" variant="inherit">
            {description}
          </Typography>
        ) : null}
      </header>
    </article>
  );
}
