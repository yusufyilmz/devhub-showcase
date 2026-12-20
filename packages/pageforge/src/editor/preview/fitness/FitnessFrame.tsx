"use client";
import { type ReactNode, useId } from "react";

import { Checkbox } from "@mydevstudio/ui/checkbox";
import { Section } from "@mydevstudio/ui/section";
import { SectionHeading } from "@mydevstudio/ui/section-heading";

// The private app supplies authorized view data and verifies every write.
// No fitness records or actions are part of the site document.
export interface FitnessAccess {
  access: "none" | "read" | "edit";
  pending?: boolean;
}
export interface FitnessPanel extends FitnessAccess {
  description?: string;
  emptyLabel: string;
  eyebrow?: string;
  title: string;
}
export function editable({ access, pending }: FitnessAccess) {
  return access === "edit" && !pending;
}

export function FitnessFrame({
  panel,
  children,
  empty,
  actions,
}: {
  panel: FitnessPanel;
  children: ReactNode;
  empty?: boolean;
  actions?: ReactNode;
}) {
  const headingId = useId();
  const { title, eyebrow, description, pending, access } = panel;
  if (access !== "read" && access !== "edit") return null;
  const heading = (
    <SectionHeading
      description={description}
      eyebrow={eyebrow}
      id={headingId}
      level={2}
      title={title}
    />
  );
  return (
    <Section
      aria-busy={pending}
      aria-labelledby={headingId}
      className="@container gap-lg bg-background p-lg text-foreground wrap-anywhere"
    >
      {empty ? (
        <>
          {heading}
          <p role="status">{panel.emptyLabel}</p>
        </>
      ) : actions ? (
        <div className="grid min-w-0 items-start gap-lg @min-[56rem]:grid-cols-[minmax(0,2fr)_minmax(0,3fr)] @min-[56rem]:grid-rows-[min-content_1fr] @min-[56rem]:gap-x-(--spacing-2xl)">
          {heading}
          <div className="min-w-0 @min-[56rem]:col-start-2 @min-[56rem]:row-span-2 @min-[56rem]:row-start-1">
            {children}
          </div>
          {actions}
        </div>
      ) : (
        <>
          {heading}
          {children}
        </>
      )}
    </Section>
  );
}

export type Completion = boolean | "indeterminate";
export function FitnessCheck({
  host,
  checked,
  id,
  label,
  detailId,
  change,
}: {
  host: FitnessAccess;
  checked?: Completion;
  id: string;
  label: string;
  detailId?: string;
  change?: (id: string, checked: boolean) => void;
}) {
  const enabled = editable(host) && !!change;
  // The archived mapping interprets mixed exercise, activity and ingredient states as unchecked.
  return (
    <Checkbox
      aria-describedby={detailId}
      aria-label={label}
      checked={checked === true}
      className="relative before:absolute before:-inset-3"
      disabled={!enabled}
      onCheckedChange={enabled ? (next) => change(id, next === true) : undefined}
    />
  );
}
