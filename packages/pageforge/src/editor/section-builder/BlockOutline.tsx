"use client";

import { useState } from "react";

import { useMessages } from "@internal/config/i18n/react";
import type {
  PageForgeAsset,
  PageForgePageDraft,
  PageForgeSectionNode,
} from "@internal/types/page";
import { pageForgeSectionBlocks, pageForgeSectionLimits } from "@internal/types/page";
import { Button } from "@mydevstudio/ui/button";
import { EditorTreeItem } from "@mydevstudio/ui/catalog-picker";
import { LayoutGrid } from "@mydevstudio/ui/icons";
import { SelectField, SelectItem } from "@mydevstudio/ui/select";
import { Switch } from "@mydevstudio/ui/switch";
import { TextField } from "@mydevstudio/ui/text-field";

import { canNest, locate } from "../../sections/block-layout";
import { VisualPicker } from "../shared/DesignFields";
import type { Dispatch } from "./ContentControls";
import { AddBlockButtons } from "./GroupFields";
import { ServiceLayoutFields } from "./ServiceLayoutFields";

type Section = PageForgePageDraft["sections"][number];
function outline(
  nodes: PageForgeSectionNode[],
  depth = 0,
): { node: PageForgeSectionNode; depth: number }[] {
  return nodes.flatMap((node) => {
    const item = { depth, node };
    return node.kind === "group" ? [item, ...outline(node.children, depth + 1)] : [item];
  });
}

function blockGroups(nodes: PageForgeSectionNode[]) {
  return outline(nodes)
    .map(({ node }) => node)
    .filter((node) => node.kind === "group");
}

function blockTitle(node: PageForgeSectionNode) {
  if (node.kind === "service") return node.item.title;
  if (node.kind === "text") return node.heading || "Text";
  if (node.kind === "card") return node.title || node.kind;
  if (node.kind === "group" && node.collection) return node.collection;
  return node.kind;
}

export function BlockList({
  nodes,
  selected,
  openBlock,
  refresh,
}: {
  nodes: PageForgeSectionNode[];
  selected?: string;
  openBlock: (key: string) => void;
  refresh: () => void;
}) {
  return (
    <div className="grid gap-xs">
      {outline(nodes).map(({ node, depth }, index) => {
        const title = blockTitle(node);
        return (
          <div
            className="flex min-w-0 items-center gap-xs"
            key={node.id}
            style={{ marginInlineStart: `${depth * 0.75}rem` }}
          >
            <EditorTreeItem
              className="flex-1"
              hidden={node.enabled === false}
              icon={node.kind === "group" ? undefined : <LayoutGrid />}
              onSelect={() => openBlock(node.id)}
              selected={node.id === selected}
              title={`${index + 1} · ${title}`}
            />
            <Switch
              aria-label={`Show ${title}`}
              checked={node.enabled !== false}
              onCheckedChange={(shown) => {
                node.enabled = shown;
                refresh();
              }}
            />
          </div>
        );
      })}
    </div>
  );
}

export function NewBlocks({
  allowGroups,
  available,
  insert,
}: {
  available?: PageForgeAsset;
  allowGroups: boolean;
  insert: (node: PageForgeSectionNode) => void;
}) {
  const { sectionAuthoring: a, sectionTools: t, sectionLayouts: layouts } = useMessages().studio;
  const [video, setVideo] = useState("");
  const [name, setName] = useState("");
  const valid = pageForgeSectionBlocks.video.shape.youtubeId.safeParse(video).success;
  return (
    <div data-insert="">
      <AddBlockButtons insert={insert} />
      {allowGroups && (
        <>
          <Button
            onClick={() =>
              insert({ children: [], id: crypto.randomUUID(), kind: "group", layout: "stack" })
            }
            variant="outline"
          >
            {a.addGroup}
          </Button>
          {(["quotes", "facts", "metrics", "steps", "timeline"] as const).map((collection) => (
            <Button
              key={collection}
              onClick={() =>
                insert({
                  children: [{ id: crypto.randomUUID(), kind: "card", title: a.entry }],
                  collection,
                  id: crypto.randomUUID(),
                  kind: "group",
                  layout: "stack",
                })
              }
              variant="outline"
            >
              {layouts[collection]}
            </Button>
          ))}
        </>
      )}
      <Button
        disabled={!available}
        onClick={() => {
          if (available)
            insert({
              id: crypto.randomUUID(),
              kind: "media",
              media: { alt: available.label, assetId: available.id },
            });
        }}
        variant="outline"
      >
        {t.addMedia}
      </Button>
      {!available && <p className="text-sm text-muted-foreground">{a.noImages}</p>}
      <Button
        onClick={() =>
          insert({
            id: crypto.randomUUID(),
            items: [
              {
                destination: { anchor: "contact", type: "anchor" },
                id: crypto.randomUUID(),
                label: t.newLink,
              },
            ],
            kind: "links",
          })
        }
        variant="outline"
      >
        {t.addLinks}
      </Button>

      <details>
        <summary>{t.addVideo}</summary>
        <div className="grid gap-sm">
          <p>{t.videoHelp}</p>
          <TextField
            label={t.videoTitle}
            onChange={(event) => setName(event.currentTarget.value)}
            value={name}
          />
          <TextField
            label={t.video}
            onChange={(event) => setVideo(event.currentTarget.value)}
            value={video}
          />
          <Button
            disabled={!valid || !name.trim()}
            onClick={() =>
              insert({
                id: crypto.randomUUID(),
                kind: "video",
                title: name.trim(),
                youtubeId: video,
              })
            }
          >
            {t.addVideo}
          </Button>
        </div>
      </details>
    </div>
  );
}

export function MoveBlock({
  nodes,
  block,
  parentId,
  run,
}: {
  nodes: PageForgeSectionNode[];
  block: PageForgeSectionNode;
  parentId?: string;
  run: Dispatch;
}) {
  const t = useMessages().studio.sectionTools;
  const groups = blockGroups(nodes).filter((node) => node.id !== block.id);
  if (!groups.length) return null;
  return (
    <SelectField
      label={t.moveTo}
      onValueChange={(target) => {
        if (target === (parentId ?? "root")) return;
        const group = groups.find((item) => item.id === target);
        run([
          {
            id: block.id,
            index: group?.children.length ?? nodes.length,
            parentId: group?.id ?? null,
            type: "move",
          },
        ]);
      }}
      value={parentId ?? "root"}
    >
      <SelectItem
        disabled={!!parentId && nodes.length >= pageForgeSectionLimits.children}
        value="root"
      >
        {t.topLevel}
      </SelectItem>
      {groups.map((item, index) => (
        <SelectItem
          disabled={
            item.id !== parentId && !canNest(block, item, locate(nodes, item.id)?.depth ?? 0)
          }
          key={item.id}
          value={item.id}
        >
          {t.group} {index + 1} · {item.collection ?? item.layout}
        </SelectItem>
      ))}
    </SelectField>
  );
}

export function GroupLayouts({ doc, refresh }: { doc: Section["document"]; refresh: () => void }) {
  if (doc.kind !== "composition") return null;
  return blockGroups(doc.content).map((node, index) => (
    <div className="grid gap-sm" key={node.id}>
      <ServiceLayoutFields
        group={node}
        onChange={(collection) => {
          node.collection = collection;
          refresh();
        }}
      />
      {!node.collection && (
        <VisualPicker
          choose={(next) => {
            node.layout = next;
            node.leftPercent = undefined;
            refresh();
          }}
          name={`Block group ${index + 1}`}
          options={["stack", "row", "grid", "split", "masonry"] as const}
          value={node.layout}
        />
      )}
    </div>
  ));
}
