import type { ReactNode } from "react";

import { Card, type CardProps } from "../../../cards/card";
import { cn } from "../../../styles/cn";

export type SectionCardProps = Omit<CardProps, "layout" | "title"> & {
  /** Figma `Card` slot: the heading shown above the body. */
  title?: ReactNode;
  /** Muted supporting line under the title. */
  description?: ReactNode;
};

/**
 * Thin adapter over the Card family for a section's card. It adds no surface style of its own:
 * the surface comes from `type`, and the padding and gap come from the stack layout.
 */
export function SectionCard({
  className,
  children,
  description,
  title,
  type,
  ...props
}: SectionCardProps) {
  return (
    <section className="min-w-0" data-slot="section-card">
      <Card
        className={cn("gap-md", className)}
        description={description}
        layout="stack"
        title={title}
        type={type}
        {...props}
      >
        {children}
      </Card>
    </section>
  );
}
