import { type ReactNode, useId } from "react";

import { cn } from "cn";

import { Button } from "../../actions/button";

export type MediaPickerItem = {
  id: string;
  label: string;
  preview?: ReactNode;
  disabled?: boolean;
};
export type MediaPickerProps = {
  title: string;
  description?: string;
  items?: readonly MediaPickerItem[];
  state?: "images" | "browse" | "empty" | "needs-approval";
  selected?: string;
  onSelect?: (id: string) => void;
  onUpload?: () => void;
  onBrowse?: () => void;
  status?: ReactNode;
  className?: string;
};

export function MediaPicker({
  title,
  description,
  items = [],
  state = "images",
  selected,
  onSelect,
  onUpload,
  onBrowse,
  status,
  className,
}: MediaPickerProps) {
  const headingId = useId();
  return (
    <section
      aria-labelledby={headingId}
      className={cn(
        "grid min-w-0 gap-md rounded-xl border border-border bg-card p-md text-card-foreground",
        className,
      )}
      data-slot="media-picker"
      data-state={state}
    >
      <header className="grid gap-xs">
        <h2 className="text-lg font-semibold" id={headingId}>
          {title}
        </h2>
        {description && <p className="text-sm text-muted-foreground">{description}</p>}
      </header>
      <div className="flex flex-wrap gap-s">
        {onUpload && (
          <Button onClick={onUpload} size="sm" type="button">
            Upload image
          </Button>
        )}
        {onBrowse && (
          <Button onClick={onBrowse} size="sm" type="button" variant="outline">
            Browse assets
          </Button>
        )}
      </div>
      {state === "needs-approval" && (
        <p className="text-sm text-muted-foreground" role="status">
          Approve this asset before publishing it.
        </p>
      )}
      {items.length > 0 ? (
        <ul className="grid grid-cols-[repeat(auto-fit,minmax(min(100%,8rem),1fr))] gap-s">
          {items.map((item) => (
            <li className="min-w-0" key={item.id}>
              <button
                aria-pressed={selected === item.id}
                className="grid w-full min-w-0 gap-xs rounded-lg border border-border p-xs text-start text-sm wrap-anywhere aria-pressed:border-primary aria-pressed:bg-primary/10 focus-visible:outline-2 focus-visible:outline-ring disabled:opacity-60"
                disabled={!onSelect || item.disabled}
                onClick={() => onSelect?.(item.id)}
                type="button"
              >
                {item.preview}
                <span>{item.label}</span>
              </button>
            </li>
          ))}
        </ul>
      ) : (
        <p className="text-sm text-muted-foreground">No images yet.</p>
      )}
      {status && (
        <div className="text-sm text-muted-foreground" role="status">
          {status}
        </div>
      )}
    </section>
  );
}
