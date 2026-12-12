"use client";

import { useId } from "react";

import { cn } from "cn";
import { Info } from "lucide-react";

import { Button } from "../../actions/button";

export type CollectionEntryEditorProps = {
  className?: string;
  onAdd: () => void;
  onCancel: () => void;
  title: string;
  description: string;
};

export function CollectionEntryEditor({
  className,
  onAdd,
  onCancel,
  title,
  description,
}: CollectionEntryEditorProps) {
  const titleId = useId();
  return (
    <section
      aria-labelledby={titleId}
      className={cn(
        "grid w-full max-w-[488px] min-w-0 gap-md rounded-xl border border-border bg-card p-md",
        className,
      )}
      data-slot="collection-entry-editor"
    >
      <h2 className="font-semibold" id={titleId}>
        {title}
      </h2>
      <p className="flex items-start gap-sm rounded-lg border border-border p-sm text-sm text-muted-foreground">
        <Info aria-hidden="true" className="size-4 shrink-0" />
        {description}
      </p>
      <div className="flex flex-wrap justify-end gap-sm">
        <Button onClick={onCancel} type="button" variant="outline">
          Cancel
        </Button>
        <Button onClick={onAdd} type="button">
          Add item
        </Button>
      </div>
    </section>
  );
}
