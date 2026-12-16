import { cn } from "@shared/theme/cn";

import { Typography } from "../../typography/typography";

export type WizardStep = { title: string };
export type WizardStepState = "complete" | "current" | "upcoming" | "error";

export type WizardStepItemProps = { className?: string; state: WizardStepState; title: string };

export function WizardStepItem({ className, state, title }: WizardStepItemProps) {
  const current = state === "current" || state === "error";
  return (
    <li
      aria-current={current ? "step" : undefined}
      className={cn(
        "flex min-w-0 flex-1 flex-col py-1.5",
        current ? "gap-[7px]" : "gap-[9px]",
        className,
      )}
      data-slot="wizard-step-item"
      data-state={state}
    >
      <span
        className={cn(
          "w-full rounded",
          state === "upcoming"
            ? "h-1 bg-border"
            : state === "error"
              ? "h-1.5 bg-destructive"
              : "bg-primary",
          current ? "h-1.5" : "h-1",
        )}
      />
      <span
        className={cn(
          "truncate text-xs",
          current
            ? "font-semibold text-foreground"
            : state === "upcoming"
              ? "text-muted-foreground"
              : "text-foreground",
          state === "error" && "text-destructive-text",
        )}
      >
        {title}
      </span>
    </li>
  );
}

export type WizardStepperProps = {
  className?: string;
  /** 1-based current step */
  current: number;
  error?: boolean;
  errorMessage?: string;
  label?: string;
  steps: readonly WizardStep[];
  viewport?: "desktop" | "mobile";
};

/** Setup / publish progress. The current step is marked with aria-current. */
export function WizardStepper({
  className,
  current,
  error = false,
  errorMessage,
  label = "Progress",
  steps,
  viewport = "desktop",
}: WizardStepperProps) {
  return (
    <nav
      aria-label={label}
      className={cn(
        "flex flex-col gap-4 rounded-md border border-border bg-card px-5 py-[18px] shadow-xs",
        className,
      )}
      data-slot="wizard-stepper"
      data-state={error ? "error" : "normal"}
      data-viewport={viewport}
    >
      <ol className={cn("flex gap-md", viewport === "mobile" && "gap-s")}>
        {steps.map((step, index) => {
          const position = index + 1;
          const state: WizardStepState =
            position < current
              ? "complete"
              : position === current
                ? error
                  ? "error"
                  : "current"
                : "upcoming";
          return <WizardStepItem key={step.title} state={state} title={step.title} />;
        })}
      </ol>
      <Typography
        as="p"
        className={cn("text-xs", error ? "text-destructive-text" : "text-muted-foreground")}
        role={error ? "alert" : undefined}
        variant="inherit"
      >
        {error && errorMessage ? errorMessage : `Step ${current} of ${steps.length}`}
      </Typography>
    </nav>
  );
}
