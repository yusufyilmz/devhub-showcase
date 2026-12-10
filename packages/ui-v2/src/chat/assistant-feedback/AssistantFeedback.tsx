import { Children, type ComponentProps, type ReactNode } from "react";

import { cn } from "cn";

export type AssistantFeedbackProps = Omit<ComponentProps<"section">, "children"> & {
  /** Heading of the section. */
  heading?: ReactNode;
  /** AssistantFeedbackItem entries. The section renders nothing when there are none. */
  children?: ReactNode;
};

/**
 * The feedback section of an assistant review. It lists one AssistantFeedbackItem per section
 * of the draft. Without any entries the section is not rendered.
 */
export function AssistantFeedback({
  heading = "Feedback by section",
  children,
  className,
  ...props
}: AssistantFeedbackProps) {
  if (Children.count(children) === 0) return null;

  return (
    <section
      className={cn("flex flex-col gap-3", className)}
      data-slot="assistant-feedback"
      {...props}
    >
      <h2 className="text-base font-semibold text-foreground">{heading}</h2>
      <ul className="flex flex-col gap-3">{children}</ul>
    </section>
  );
}
