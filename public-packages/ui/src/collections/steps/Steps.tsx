import { Button } from "../../actions/button";
import { cn } from "../../styles/cn";
import { Timeline } from "../timeline";
import type { StepsProps } from "./types";

function connector(index: number, current?: number) {
  if (index === current) return "before:bg-linear-to-b before:from-primary before:to-border";
  return current !== undefined && index < current ? "before:bg-primary" : "before:bg-border";
}

/** A vertical sequence with numbered or illustrated markers and an optional navigator. */
export function Steps({ items, current, onStepChange, className, ...props }: StepsProps) {
  if (!items.length) return null;

  return (
    <Timeline {...props} className={cn("@container/steps", className)} data-slot="steps">
      {items.map(({ id, title, description, content, icon, controls, disabled }, index) => {
        const active = index === current;
        const row = cn(
          "relative flex min-h-11 w-full items-start gap-s rounded-lg px-1 py-1.5 text-start text-sm font-medium text-muted-foreground",
          "@max-[6rem]/steps:flex-col @max-[6rem]/steps:items-center @max-[6rem]/steps:gap-1 @max-[6rem]/steps:text-center @max-[6rem]/steps:text-xs",
          active && "font-semibold text-foreground",
        );
        const rowContent = (
          <>
            <span
              aria-hidden="true"
              className={cn(
                "grid size-8 shrink-0 place-items-center rounded-full border-[1.5px] text-xs font-semibold @max-[6rem]/steps:size-6",
                active
                  ? "border-primary bg-primary text-primary-foreground shadow-[0_0_6px_2px_color-mix(in_srgb,var(--primary)_calc(20%*var(--shadow-level,1)),transparent)]"
                  : "border-border bg-card",
              )}
            >
              {icon ?? index + 1}
            </span>
            {!onStepChange && content != null ? (
              content
            ) : (
              <span className="my-auto min-w-0 wrap-anywhere">
                {title}
                {description && (
                  <span className="mt-1 block text-xs font-normal text-muted-foreground">
                    {description}
                  </span>
                )}
              </span>
            )}
          </>
        );

        return (
          <li
            aria-current={active && !onStepChange ? "step" : undefined}
            className={cn(
              "relative min-w-0 grow pb-1 last:grow-0 last:pb-0 before:absolute before:start-[19px] before:top-10 before:-bottom-1 before:w-0.5 before:rounded-full last:before:hidden @max-[6rem]/steps:before:hidden",
              connector(index, current),
            )}
            key={id}
          >
            {onStepChange ? (
              <Button
                aria-controls={controls}
                aria-current={active ? "step" : undefined}
                className={cn(
                  row,
                  "cursor-pointer focus-visible:outline-2 focus-visible:-outline-offset-2 focus-visible:outline-ring disabled:cursor-not-allowed disabled:opacity-50",
                  active ? "bg-primary/10" : "enabled:hover:bg-muted enabled:hover:text-foreground",
                )}
                disabled={disabled}
                onClick={() => onStepChange(index)}
                type="button"
                variant="unstyled"
              >
                {rowContent}
              </Button>
            ) : (
              <div className={row}>{rowContent}</div>
            )}
          </li>
        );
      })}
    </Timeline>
  );
}
