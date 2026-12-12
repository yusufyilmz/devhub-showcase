"use client";

import { useId } from "react";

import { cn } from "cn";
import { Info } from "lucide-react";

import { Button } from "../../actions/button";

export type SectionInspectorProps = {
  className?: string;
  emptyMessage?: string;
  fields?: readonly { label: string; value: string }[];
  onEdit?: () => void;
  title: string;
};

export function SectionInspector({
  className,
  emptyMessage = "Select a section to inspect its content.",
  fields = [],
  onEdit,
  title,
}: SectionInspectorProps) {
  const titleId = useId();
  return (
    <section
      aria-labelledby={titleId}
      className={cn(
        "grid w-full max-w-[312px] min-w-0 gap-sm rounded-2xl border border-border bg-card p-md shadow-md",
        className,
      )}
      data-slot="section-inspector"
    >
      <h2 className="font-semibold" id={titleId}>
        {title}
      </h2>
      {fields.length ? (
        <>
          <dl className="grid gap-sm">
            {fields.map((field) => (
              <div className="grid gap-1" key={field.label}>
                <dt className="text-muted-foreground text-xs">{field.label}</dt>
                <dd className="text-sm wrap-anywhere">{field.value}</dd>
              </div>
            ))}
          </dl>
          <Button
            className="justify-self-start"
            disabled={!onEdit}
            onClick={onEdit}
            type="button"
            variant="outline"
          >
            Edit section
          </Button>
        </>
      ) : (
        <p className="flex items-start gap-sm text-sm text-muted-foreground">
          <Info aria-hidden="true" className="size-4 shrink-0" />
          {emptyMessage}
        </p>
      )}
    </section>
  );
}
