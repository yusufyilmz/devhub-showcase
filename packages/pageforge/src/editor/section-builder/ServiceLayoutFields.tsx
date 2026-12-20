"use client";

import { useMessages } from "@internal/config/i18n/react";
import { type PageForgeSectionNode, pageForgeGroupSettingsSchema } from "@internal/types/page";
import { Label } from "@mydevstudio/ui/label";
import { SelectField, SelectItem } from "@mydevstudio/ui/select";
import { Switch } from "@mydevstudio/ui/switch";
import { Textarea } from "@mydevstudio/ui/textarea";

import { cardCollections } from "../../sections/block-layout";

type Group = Extract<PageForgeSectionNode, { kind: "group" }>;
const cards = ["cards", ...cardCollections] as const;
const services = [
  "cards",
  "list",
  "gallery",
  "carousel",
  "accordion",
  "tabs",
  "numbered",
  "packages",
  "comparison",
  "index",
] as const;

export function ServiceLayoutFields({
  group,
  onChange,
}: {
  group: Group;
  onChange: (collection: Group["collection"]) => void;
}) {
  const labels = useMessages().studio.sectionLayouts;
  const feature = group.collection === "bento" || group.collection === "walkthrough";
  const cardGroup = group.children.every((node) => node.kind === "card");
  if (
    !group.children.length ||
    (!cardGroup && group.children.some((node) => node.kind !== "service"))
  )
    return null;
  const label = feature
    ? labels.featureLayout
    : cardGroup
      ? labels.cardLayout
      : labels.serviceLayout;
  return (
    <Label>
      {label}
      <SelectField
        aria-label={label}
        className="w-full"
        onValueChange={(choice) =>
          onChange(
            choice === "cards"
              ? undefined
              : pageForgeGroupSettingsSchema.shape.collection.parse(choice),
          )
        }
        value={group.collection ?? "cards"}
      >
        {(cardGroup ? cards : services).map((layout) => (
          <SelectItem key={layout} value={layout}>
            {labels[layout]}
          </SelectItem>
        ))}
      </SelectField>
    </Label>
  );
}

export function ServiceDetailsField({
  node,
  refresh,
}: {
  node: Extract<PageForgeSectionNode, { kind: "service" }>;
  refresh: () => void;
}) {
  const labels = useMessages().studio.sectionLayouts;
  return (
    <>
      <Label>
        {labels.details}
        <Textarea
          onChange={(event) => {
            node.details = event.target.value ? event.target.value.split("\n") : undefined;
            refresh();
          }}
          value={node.details?.join("\n") ?? ""}
        />
      </Label>
      <p className="text-xs text-muted-foreground">{labels.comparisonHelp}</p>
      <Label className="flex items-center justify-between">
        {labels.featureOffer}
        <Switch
          checked={!!node.item.highlight}
          onCheckedChange={(checked) => {
            node.item.highlight = checked;
            if (checked && node.card?.shimmer === undefined)
              node.card = { ...node.card, shimmer: true };
            refresh();
          }}
        />
      </Label>
      {node.actions?.map(
        (action) =>
          "destination" in action && (
            <Label className="flex items-center justify-between" key={action.id}>
              {labels.enableAction} · {action.label}
              <Switch
                checked={!action.disabled}
                onCheckedChange={(checked) => {
                  action.disabled = !checked;
                  refresh();
                }}
              />
            </Label>
          ),
      )}
    </>
  );
}
