"use client";

import { useMessages } from "@internal/config/i18n/react";
import { type PageForgeSectionNode, pageForgeGroupSettingsSchema } from "@internal/types/page";
import { TextField } from "@mystudio/ui/text-field";

import { cardCollections } from "../../document/sections/block-layout";
import { Choice } from "../shared/DesignFields";
import { SwitchField } from "./ContentControls";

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
    <Choice
      choices={cardGroup ? cards : services}
      inline
      label={label}
      labels={labels}
      value={group.collection ?? "cards"}
      write={(choice) =>
        onChange(
          choice === "cards"
            ? undefined
            : pageForgeGroupSettingsSchema.shape.collection.parse(choice),
        )
      }
    />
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
      <TextField
        className="min-h-16"
        helperText={labels.comparisonHelp}
        label={labels.details}
        onChange={(event) => {
          node.details = event.target.value ? event.target.value.split("\n") : undefined;
          refresh();
        }}
        textarea
        value={node.details?.join("\n") ?? ""}
      />

      <SwitchField
        checked={!!node.item.highlight}
        label={labels.featureOffer}
        onCheckedChange={(checked) => {
          node.item.highlight = checked;
          if (checked && node.card?.shimmer === undefined)
            node.card = { ...node.card, shimmer: true };
          refresh();
        }}
      />
      {node.actions?.map(
        (action) =>
          "destination" in action && (
            <SwitchField
              checked={!action.disabled}
              key={action.id}
              label={`${labels.enableAction} · ${action.label}`}
              onCheckedChange={(checked) => {
                action.disabled = !checked;
                refresh();
              }}
            />
          ),
      )}
    </>
  );
}
