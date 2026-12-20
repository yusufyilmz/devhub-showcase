"use client";

import { useId } from "react";

import { useMessages } from "@internal/config/i18n/react";
import type {
  PageForgeBinding,
  PageForgeCollectionProjection,
  PageForgeSectionNode,
} from "@internal/types/page";
import { Label } from "@mydevstudio/ui/label";
import { SelectField, SelectItem } from "@mydevstudio/ui/select";

type Props = {
  node: PageForgeSectionNode;
  collections?: readonly PageForgeCollectionProjection[];
  refresh: () => void;
};

function sourceKey(source?: PageForgeBinding) {
  return source ? `${source.kind}/${source.collection}/${source.entry}/${source.field}` : "";
}

export function BindingFields({ node, collections = [], refresh }: Props) {
  const labels = useMessages().studio.sectionBindings;
  const id = useId();
  if (node.kind !== "card" && node.kind !== "text") return null;
  const title = node.kind === "card" ? node.titleSource?.binding : undefined;
  const entries = collections.flatMap((collection) =>
    collection.entries.map((entry) => ({
      label: `${collection.title} · ${entry.title}`,
      source: { collection: collection.slug, entry: entry.slug, kind: collection.kind },
    })),
  );
  if (!entries.length && !title && !node.binding)
    return collections.length ? (
      <p className="text-muted-foreground text-sm">{labels.empty}</p>
    ) : null;

  // Only projected fields are selectable. Never store a projected value in the authored fallback.
  const titles = entries.map(({ label, source }) => ({
    binding: { ...source, field: "title" as const },
    label,
  }));
  const bodies = entries.flatMap(({ label, source }) =>
    (["summary", "title"] as const).map((field) => ({
      binding: { ...source, field },
      label: `${label} · ${labels[field]}`,
    })),
  );
  const choices = [
    ...(node.kind === "card"
      ? [{ binding: title, key: "titleSource" as const, options: titles }]
      : []),
    { binding: node.binding, key: "bodySource" as const, options: bodies },
  ].map(({ key, binding, options }) => {
    const value = sourceKey(binding);
    return {
      key,
      missing: !!value && !options.some((o) => sourceKey(o.binding) === value),
      options,
      value,
    };
  });
  return (
    <div className="grid min-w-0 gap-xs">
      {choices.map(({ key, options, value, missing }) => (
        <div className="grid min-w-0 gap-xs" key={key}>
          <Label htmlFor={`${id}-${key}`}>{labels[key]}</Label>
          <SelectField
            aria-describedby={`${id}-note`}
            className="w-full"
            disabled={!options.length && !missing}
            emptyLabel={labels.manual}
            id={`${id}-${key}`}
            onValueChange={(next) => {
              const selected = options.find((o) => sourceKey(o.binding) === next)?.binding;
              if (next && !selected) return;
              if (key === "titleSource" && node.kind === "card") {
                node.titleSource = selected
                  ? { binding: { ...selected, field: "title" } }
                  : undefined;
              } else {
                node.binding = selected;
                if (selected && node.kind === "text") node.format = undefined;
              }
              refresh();
            }}
            value={value}
          >
            {missing && (
              <SelectItem disabled value={value}>
                {labels.missing}
              </SelectItem>
            )}
            {options.map(({ binding, label }) => (
              <SelectItem key={sourceKey(binding)} value={sourceKey(binding)}>
                {label}
              </SelectItem>
            ))}
          </SelectField>
        </div>
      ))}
      <p className="text-muted-foreground text-sm" id={`${id}-note`} role="status">
        {choices.some((choice) => choice.missing) ? labels.unavailable : labels.fallback}
      </p>
    </div>
  );
}
