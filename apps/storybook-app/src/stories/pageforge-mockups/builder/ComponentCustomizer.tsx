import { useState } from "react";

import type { SectionCommand } from "@internal/pageforge/sections";
import type { PageForgeSectionDraft, PageForgeSectionNode } from "@internal/types/page";
import { Button } from "@mydevstudio/ui/button";
import { Card } from "@mydevstudio/ui/card";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@mydevstudio/ui/select";

import { Choices } from "./Choices";
import { CardThemeControls, VisualPicker } from "./InspectorControls";
import { type CardNode, type Edit, parts, partTitle } from "./parts";

function CardStyle({ node, edit }: { node: CardNode; edit: Edit }) {
  const { card, kind, id } = node;
  function change(card: NonNullable<CardNode["card"]>) {
    edit({ changes: { card, kind }, id, type: "update" });
  }
  return (
    <div className="grid gap-md">
      <VisualPicker
        choose={(type) => change({ type })}
        name="Card style"
        options={
          ["default", "elevated", "glass", "gradient", "subtle", "ghost", "outline"] as const
        }
        preview={(type) => (
          <Card asChild className="flex h-14 items-center px-sm font-semibold" type={type}>
            <span>Aa</span>
          </Card>
        )}
        value={card?.type ?? "default"}
      />
      <Choices
        choose={(fontStyle) => change({ fontStyle })}
        name="Font style"
        options={["normal", "italic"] as const}
        value={card?.fontStyle ?? "normal"}
      />
      <CardThemeControls
        apply={(theme) => change({ theme })}
        reset={(key) => {
          if (!card?.theme?.[key]) return;
          const theme = { ...card.theme };
          delete theme[key];
          // Card updates merge. Reset and reapply the remaining overrides as one undo step.
          const commands: SectionCommand[] = [
            { field: "card", id, key: "theme", type: "reset-node" },
          ];
          if (Object.keys(theme).length)
            commands.push({ changes: { card: { theme }, kind }, id, type: "update" });
          edit(commands);
        }}
        theme={card?.theme}
      />
      <Button
        disabled={!card}
        onClick={() => edit({ field: "card", id, type: "reset-node" })}
        size="sm"
        variant="outline"
      >
        Use section style
      </Button>
    </div>
  );
}

type Props = { section: PageForgeSectionDraft; edit: Edit; active?: string };

export function ComponentLayout({ node, edit }: { node: PageForgeSectionNode; edit: Edit }) {
  const { id } = node;
  switch (node.kind) {
    case "group":
      return (
        <Choices
          choose={(layout) => edit({ id, settings: { layout }, type: "layout" })}
          name="Layout"
          options={["grid", "stack", "row", "split"] as const}
          value={node.layout}
        />
      );
    case "gallery":
      return (
        <Choices
          choose={(layout) => edit({ changes: { kind: "gallery", layout }, id, type: "update" })}
          name="Gallery layout"
          options={["grid", "featured", "carousel"] as const}
          value={node.layout}
        />
      );
    case "faq":
      return (
        <Choices
          choose={(layout) => edit({ changes: { kind: "faq", layout }, id, type: "update" })}
          name="FAQ layout"
          options={["accordion", "tabs"] as const}
          value={node.layout}
        />
      );
    default:
      return null;
  }
}

function targets(section: PageForgeSectionDraft) {
  const { header, footer, content } = section.document;
  const items = parts(content).flatMap(({ node }) =>
    node.kind === "service" ||
    node.kind === "card" ||
    node.kind === "gallery" ||
    node.kind === "faq"
      ? [{ id: node.id, label: partTitle(node), node }]
      : [],
  );
  return [
    ...items,
    ...(header?.title ? [{ id: "header", label: "Heading", node: undefined }] : []),
    ...(footer ? [{ id: "footer", label: "Footer", node: undefined }] : []),
  ];
}

export function canCustomize(section: PageForgeSectionDraft, active?: string) {
  return targets(section).some(({ id }) => !active || active === id);
}

export function ComponentCustomizer({ section, edit, active }: Props) {
  const [picked, setPicked] = useState<string>();
  const items = targets(section);
  const target = items.find(({ id }) => id === (active ?? picked)) ?? items[0];
  if (!target) return null;
  const { node, id } = target;
  const { header, footer } = section.document;
  return (
    <div className="grid min-w-0 gap-md">
      {!active && items.length > 1 && (
        <Select onValueChange={setPicked} value={id}>
          <SelectTrigger aria-label="Component" className="w-full">
            <SelectValue />
          </SelectTrigger>
          <SelectContent>
            {items.map((item) => (
              <SelectItem key={item.id} value={item.id}>
                {item.label}
              </SelectItem>
            ))}
          </SelectContent>
        </Select>
      )}
      {node &&
        (node.kind === "card" || node.kind === "service" ? (
          <CardStyle edit={edit} key={id} node={node} />
        ) : (
          <ComponentLayout edit={edit} node={node} />
        ))}
      {id === "header" && (
        <Choices
          choose={(textEffect) => edit({ fields: { header: { textEffect } }, type: "set" })}
          name="Heading effect"
          options={["none", "gradient"] as const}
          value={header?.textEffect ?? "none"}
        />
      )}
      {id === "footer" && (
        <>
          <Choices
            choose={(layout) => edit({ fields: { footer: { layout } }, type: "set" })}
            name="Footer layout"
            options={["stacked", "inline"] as const}
            value={footer?.layout ?? "stacked"}
          />
          <Choices
            choose={(v) => edit({ fields: { footer: { showDivider: v === "show" } }, type: "set" })}
            name="Divider"
            options={["show", "hide"] as const}
            value={footer?.showDivider === false ? "hide" : "show"}
          />
        </>
      )}
    </div>
  );
}
