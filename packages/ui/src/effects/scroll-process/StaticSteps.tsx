// biome-ignore-all lint/a11y/useSemanticElements: the steps form a named group, not form fields, so fieldset would imply controls.
import type { ComponentProps } from "react";

import { cn } from "cn";

import { Typography } from "../../typography/typography";
import type { ScrollProcessStep } from "./types";

type StaticStepsProps = Omit<ComponentProps<"div">, "children"> & {
  steps: ScrollProcessStep[];
  label: string;
};

/** Every step listed in order, for narrow or short viewports and reduced motion. */
export function StaticSteps({ steps, label, className, ...props }: StaticStepsProps) {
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
            <span aria-hidden="true" className="text-sm font-medium text-muted-foreground">
              {String(index + 1).padStart(2, "0")}
            </span>
            <Typography
              as="h3"
              className="text-base font-semibold text-foreground"
              variant="inherit"
            >
              {item.title}
            </Typography>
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
