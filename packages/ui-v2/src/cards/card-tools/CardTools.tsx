import type { ComponentProps, ReactNode } from "react";

import { cn } from "cn";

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

const liftClass = "[translate:0_-4px]";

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
    "flex size-10 items-center justify-center rounded-md border border-border/60 bg-card text-primary transition-[translate] duration-200 motion-reduce:transition-none",
    "group-hover:[translate:0_-4px] group-focus-within:[translate:0_-4px]",
    state === "hover" && liftClass,
  );

  return (
    <article
      className={cn(
        "group flex min-w-0 flex-col gap-4 rounded-xl border border-border/75 bg-card p-4 text-card-foreground",
        className,
      )}
      data-slot="card-tools"
      data-state={state}
      {...props}
    >
      <ul className="flex flex-wrap justify-center gap-2 rounded-lg border border-border/60 bg-muted/60 px-3 py-4">
        {tools.map((tool, index) => {
          const style = { transitionDelay: `${index * 40}ms` };
          return (
            <li key={tool.label}>
              {tool.href ? (
                <a
                  className={cn(iconClass, "focus-visible:outline-2 focus-visible:outline-ring")}
                  href={tool.href}
                  style={style}
                >
                  <span aria-hidden className="flex">
                    {tool.icon}
                  </span>
                  <span className="sr-only">{tool.label}</span>
                </a>
              ) : (
                <span aria-label={tool.label} className={iconClass} role="img" style={style}>
                  <span aria-hidden className="flex">
                    {tool.icon}
                  </span>
                </span>
              )}
            </li>
          );
        })}
      </ul>
      <header className="flex min-w-0 flex-col gap-1">
        <h3 className="text-base font-semibold leading-5">{title}</h3>
        {description ? (
          <p className="text-sm leading-5 text-muted-foreground">{description}</p>
        ) : null}
      </header>
    </article>
  );
}
