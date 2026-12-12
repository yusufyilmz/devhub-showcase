"use client";

import { useId } from "react";

import { cn } from "cn";
import { ImageIcon, Plus } from "lucide-react";

import { Button } from "../../actions/button";

export type MediaPickerAsset = {
  alt: string;
  id: string;
  src: string;
  title: string;
};

export type MediaPickerProps = {
  assets: readonly MediaPickerAsset[];
  className?: string;
  description: string;
  emptyMessage?: string;
  onAdd: (assetId: string) => void;
  title: string;
};

export function MediaPicker({
  assets,
  className,
  description,
  emptyMessage = "Upload images to your site’s asset library to add them here.",
  onAdd,
  title,
}: MediaPickerProps) {
  const titleId = useId();
  return (
    <section
      aria-labelledby={titleId}
      className={cn(
        "grid w-full max-w-[480px] gap-sm rounded-xl border border-border bg-card p-md",
        className,
      )}
      data-slot="media-picker"
    >
      <div>
        <h2 className="font-semibold" id={titleId}>
          {title}
        </h2>
        <p className="text-sm text-muted-foreground wrap-anywhere">{description}</p>
      </div>
      {assets.length ? (
        <ul className="grid gap-xs">
          {assets.map((asset) => (
            <li
              className="flex min-w-0 items-center gap-sm rounded-lg border border-border p-xs"
              key={asset.id}
            >
              {/* biome-ignore lint/performance/noImgElement: This shared picker accepts caller-owned image URLs. */}
              <img
                alt={asset.alt}
                className="size-12 shrink-0 rounded-md object-cover"
                src={asset.src}
              />
              <span className="min-w-0 flex-1 text-sm wrap-anywhere">{asset.title}</span>
              <Button
                aria-label={`Add ${asset.title}`}
                onClick={() => onAdd(asset.id)}
                size="sm"
                type="button"
                variant="outline"
              >
                <Plus aria-hidden="true" />
                Add
              </Button>
            </li>
          ))}
        </ul>
      ) : (
        <p className="flex items-start gap-sm rounded-lg border border-border p-sm text-sm text-muted-foreground">
          <ImageIcon aria-hidden="true" className="size-4 shrink-0" />
          {emptyMessage}
        </p>
      )}
    </section>
  );
}
