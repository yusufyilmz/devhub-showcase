// biome-ignore-all lint/a11y/useSemanticElements: the steps form a named group, not form fields, so fieldset would imply controls.
import type { ComponentProps } from "react";

import { cn } from "../../../styles/cn";
import { Typography } from "../../../typography/typography";
import type { ScrollProcessProps, ScrollProcessStep } from "./types";

type StaticStepsProps = Omit<ComponentProps<"div">, "children"> & {
  steps: ScrollProcessStep[];
  label: string;
  getStepLabel?: ScrollProcessProps["getStepLabel"];
};

/** Every step listed in order, for narrow or short viewports and reduced motion. */
export function StaticSteps({ steps, label, className, getStepLabel, ...props }: StaticStepsProps) {
  return (
    <div
      aria-label={label}
      className={cn("grid min-w-0 gap-lg", className)}
      data-mode="static"
      data-slot="scroll-process"
      role="group"
      {...props}
    >
      <ol className="m-0 grid list-none gap-lg p-0">
        {steps.map((item, index) => (
          <li className="grid min-w-0 gap-s" data-slot="scroll-process-step" key={item.id}>
            <div className="grid gap-s" data-slot="scroll-process-heading">
              <span
                aria-hidden={!getStepLabel}
                className="text-sm font-medium text-muted-foreground"
              >
                {getStepLabel?.(index + 1, steps.length) ?? String(index + 1).padStart(2, "0")}
              </span>
              <Typography
                as="h3"
                className="text-base font-semibold text-foreground"
                variant="inherit"
              >
                {item.title}
              </Typography>
            </div>
            {item.description ? (
              <div className="text-sm text-muted-foreground">{item.description}</div>
            ) : null}
            {item.media}
          </li>
        ))}
      </ol>
    </div>
  );
}
