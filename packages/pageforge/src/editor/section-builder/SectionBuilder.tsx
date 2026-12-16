"use client";

import { useMessages } from "@shared/i18n/react";
import type {
  PageForgeAsset,
  PageForgePageDraft,
  PageForgeSectionDraft,
  PageForgeSectionNode,
  PageForgeSectionTheme,
} from "@shared/types/page";
import { pageForgeSectionBlocks } from "@shared/types/page";
import { Button } from "@shared/ui/button";
import {
  ChevronRight,
  Eye,
  EyeOff,
  FileText,
  Layers,
  LayoutGrid,
  Trash2,
  Type,
} from "@shared/ui/icons";
import { Label } from "@shared/ui/label";
import { SelectField, SelectItem } from "@shared/ui/select";
import { Switch } from "@shared/ui/switch";
import { Textarea } from "@shared/ui/textarea";

import { type BlockTarget, insertBlock, locate, removeBlock } from "../../sections/block-layout";
import { BuilderDock } from "../shared/BuilderDock";
import {
  appearanceTools,
  type Category,
  Field,
  isCategory,
  SpacingPicker,
  StylePicker,
  sectionName,
  VisualPicker,
} from "../shared/DesignFields";
import { SectionCatalog } from "../shared/SectionCatalog";

type Section = PageForgePageDraft["sections"][number];
function NodeFields({
  node,
  refresh,
  assets,
}: {
  assets: PageForgeAsset[];
  node: PageForgeSectionNode;
  refresh: () => void;
}) {
  const labels = useMessages().studio.sectionLayouts;
  const body = node.kind === "service" ? node.item : node;
  return (
    <fieldset className="grid min-w-0 gap-sm">
      <legend className="capitalize">{node.kind}</legend>
      <StylePicker
        theme={node.theme}
        write={(theme) => {
          node.theme = theme;
          refresh();
        }}
      />
      {"title" in body && (
        <Field
          label="Title"
          value={body.title}
          write={(v) => {
            body.title = v;
            refresh();
          }}
        />
      )}
      {node.kind === "text" && (
        <Field
          label="Subheading"
          value={node.heading}
          write={(v) => {
            node.heading = v || undefined;
            refresh();
          }}
        />
      )}
      {node.kind === "service" && (
        <Field
          label="Description"
          value={node.item.meta}
          write={(v) => {
            node.item.meta = v;
            refresh();
          }}
        />
      )}
      {(node.kind === "service" || node.kind === "card" || node.kind === "text") && (
        <label>
          Body
          <Textarea
            className="block w-full rounded-md border bg-background p-sm"
            onChange={(e) => {
              (node.kind === "service" ? node.item : node).body = e.target.value;
              refresh();
            }}
            unstyled
            value={(node.kind === "service" ? node.item : node).body ?? ""}
          />
        </label>
      )}
      {(node.kind === "faq" || node.kind === "gallery") && (
        <Label>
          {node.kind === "faq" ? labels.faqLayout : labels.galleryLayout}
          <SelectField
            aria-label={node.kind === "faq" ? labels.faqLayout : labels.galleryLayout}
            className="w-full"
            onValueChange={(choice) => {
              if (node.kind === "faq")
                node.layout = pageForgeSectionBlocks.faq.shape.layout.parse(choice);
              else node.layout = pageForgeSectionBlocks.gallery.shape.layout.parse(choice);
              refresh();
            }}
            value={node.layout}
          >
            {pageForgeSectionBlocks[node.kind].shape.layout.options.map((layout) => (
              <SelectItem key={layout} value={layout}>
                {labels[layout]}
              </SelectItem>
            ))}
          </SelectField>
        </Label>
      )}
      {node.kind === "faq" &&
        node.items.map((item) => (
          <div key={item.id}>
            <Field
              label="Question"
              value={item.question}
              write={(v) => {
                item.question = v;
                refresh();
              }}
            />
            <Field
              label="Answer"
              value={item.answer}
              write={(v) => {
                item.answer = v;
                refresh();
              }}
            />
          </div>
        ))}
      {node.kind === "gallery" &&
        node.images.map((item) => (
          <div key={item.id}>
            <Label>
              Site image
              <SelectField
                className="w-full"
                onValueChange={(choice) => {
                  item.assetId = choice;
                  refresh();
                }}
                value={item.assetId}
              >
                {assets.map((asset) => (
                  <SelectItem key={asset.id} value={asset.id}>
                    {asset.label} · {asset.status}
                  </SelectItem>
                ))}
              </SelectField>
            </Label>
            <Field
              label="Alternative text"
              value={item.alt}
              write={(v) => {
                item.alt = v;
                refresh();
              }}
            />
            <Field
              label="Caption"
              value={item.caption}
              write={(v) => {
                item.caption = v;
                refresh();
              }}
            />
          </div>
        ))}
      <Button
        onClick={() => {
          node.enabled = node.enabled === false;
          refresh();
        }}
        variant="outline"
      >
        {node.enabled === false ? <Eye /> : <EyeOff />}
        {node.enabled === false ? "Show" : "Hide"} block
      </Button>
    </fieldset>
  );
}

export type SectionPanel = "catalog" | "add" | "outline" | "content" | Category | null;
export function SectionBuilder({
  insertBelow,
  assetUrl,

  panel,
  selected,
  openBlock,
  target,
  setPanel,
  section,
  assets,
  preview,
  placementTheme,
}: {
  insertBelow: (section: PageForgeSectionDraft) => void;
  assetUrl: (id: string) => string;

  selected?: string;
  openBlock: (id?: string) => void;
  target?: BlockTarget;
  panel: SectionPanel;
  setPanel: (panel: SectionPanel) => void;
  section: Section;
  assets: PageForgeAsset[];
  preview: (draft: Section, theme?: PageForgeSectionTheme) => void;
  placementTheme?: PageForgeSectionTheme;
}) {
  const draft = structuredClone(section);
  const doc = draft.document;
  const refresh = () => preview(draft, placementTheme);
  function insert(node: Exclude<PageForgeSectionNode, { kind: "group" }>) {
    if (doc.kind !== "composition") return;
    insertBlock(doc.content, node, target);
    refresh();
    openBlock(node.id);
  }
  const block = doc.kind === "composition" && selected && locate(doc.content, selected)?.node;
  function changeTheme(theme: PageForgeSectionTheme) {
    if (doc.kind === "composition") {
      doc.theme = theme;
      refresh();
    } else preview(draft, theme);
  }
  const theme = doc.kind === "composition" ? doc.theme : placementTheme;
  const layout = (
    <div className="grid gap-md">
      <SpacingPicker name="Section spacing" theme={theme} write={changeTheme} />
      {doc.kind === "composition" &&
        outline(doc.content).map(
          (node, index) =>
            node.kind === "group" && (
              <VisualPicker
                choose={(next) => {
                  node.layout = next;
                  node.leftPercent = undefined;
                  refresh();
                }}
                key={node.id}
                name={`Block group ${index + 1}`}
                options={["stack", "row", "grid", "split"] as const}
                value={node.layout}
              />
            ),
        )}
    </div>
  );
  function catalog() {
    if (doc.kind !== "composition")
      return <SectionCatalog assets={assets} assetUrl={assetUrl} below onAdd={insertBelow} />;
    return (
      <SectionCatalog
        assets={assets}
        assetUrl={assetUrl}
        destination={{ document: doc, id: draft.id }}
        onAdd={(sample) => {
          doc.content.push(...sample.document.content);
          refresh();
          openBlock(sample.document.content[0]?.id);
        }}
      />
    );
  }
  const titles = {
    add: target ? `Add block ${target.side}` : "Add block",
    catalog: "Section catalog",
    content: sectionName(section),
    outline: "Section outline",
  };
  return (
    <BuilderDock
      actions={
        doc.kind === "composition"
          ? ["add", "catalog", "outline", "content", ...appearanceTools]
          : ["catalog", "content", ...appearanceTools]
      }
      inspector={{ design: "Theme", settings: "content" }}
      label="Section tools"
      panel={panel}
      select={setPanel}
      title={isCategory(panel) ? `Section ${panel}` : titles[panel ?? "content"]}
    >
      {panel === "catalog" ? (
        catalog()
      ) : isCategory(panel) ? (
        <StylePicker
          category={panel}
          layout={layout}
          scope="section"
          select={setPanel}
          theme={theme}
          write={changeTheme}
        />
      ) : panel === "add" ? (
        <div data-insert="">
          <Button
            onClick={() => insert({ body: "", id: crypto.randomUUID(), kind: "text" })}
            variant="outline"
          >
            <Type /> Add text block
          </Button>
          <Button
            onClick={() => insert({ id: crypto.randomUUID(), kind: "card", title: "New card" })}
            variant="outline"
          >
            <LayoutGrid /> Add card
          </Button>
        </div>
      ) : panel === "outline" && doc.kind === "composition" ? (
        <>
          <Button data-menu-row="" onClick={() => openBlock()} variant="outline">
            <FileText />
            <span className="flex-1 text-left">All content</span>
            <ChevronRight />
          </Button>
          <BlockList
            nodes={doc.content}
            openBlock={openBlock}
            refresh={refresh}
            selected={selected}
          />
          <Button onClick={() => setPanel("add")}>Add block</Button>
        </>
      ) : (
        <ContentFields
          assets={assets}
          block={block || undefined}
          doc={doc}
          openBlock={openBlock}
          refresh={refresh}
        />
      )}
    </BuilderDock>
  );
}

function outline(nodes: PageForgeSectionNode[]): PageForgeSectionNode[] {
  return nodes.flatMap((node) =>
    node.kind === "group" ? [node, ...outline(node.children)] : [node],
  );
}

function BlockList({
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
      {outline(nodes).map((node, index) => {
        const title =
          node.kind === "service"
            ? node.item.title
            : node.kind === "text"
              ? node.heading || "Text"
              : node.kind;
        const depth = locate(nodes, node.id)?.depth ?? 0;
        return (
          <div
            data-active={node.id === selected}
            data-menu-row=""
            key={node.id}
            style={{ marginInlineStart: `${depth * 0.75}rem` }}
          >
            <Button data-item-label="" onClick={() => openBlock(node.id)} variant="ghost">
              {node.kind === "group" ? <Layers /> : <LayoutGrid />}
              <span className="truncate">
                {index + 1} · {title}
                {node.enabled === false ? " (hidden)" : ""}
              </span>
            </Button>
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

function ContentFields({
  assets,
  block,
  doc,
  refresh,
  openBlock,
}: {
  assets: PageForgeAsset[];

  block?: PageForgeSectionNode;
  doc: Section["document"];
  refresh: () => void;
  openBlock: (key?: string) => void;
}) {
  return doc.kind === "composition" ? (
    <>
      {block ? (
        <Button data-menu-row="" onClick={() => openBlock()} variant="outline">
          <FileText />
          All content
        </Button>
      ) : (
        <>
          <Field
            label="Heading"
            value={doc.header?.title}
            write={(title) => {
              doc.header = { ...doc.header, title: title || undefined };
              refresh();
            }}
          />
          <Field
            label="Introduction"
            value={doc.header?.description}
            write={(description) => {
              doc.header = { ...doc.header, description };
              refresh();
            }}
          />
        </>
      )}
      {block ? (
        <>
          <NodeFields assets={assets} node={block} refresh={refresh} />
          {block.kind === "group" && (
            <BlockList nodes={block.children} openBlock={openBlock} refresh={refresh} />
          )}
          <Button
            onClick={() => {
              removeBlock(doc.content, block.id);
              openBlock();
              refresh();
            }}
            variant="ghost"
          >
            <Trash2 />
            Delete block
          </Button>
        </>
      ) : (
        doc.content.length > 0 && (
          <div className="grid gap-sm">
            <h2 className="font-semibold">Content blocks</h2>
            <BlockList nodes={doc.content} openBlock={openBlock} refresh={refresh} />
          </div>
        )
      )}
      {!block && (
        <Field
          label="Footer"
          value={doc.footer?.supportingText}
          write={(supportingText) => {
            doc.footer = { ...doc.footer, supportingText };
            refresh();
          }}
        />
      )}
    </>
  ) : (
    <>
      <Field
        label="Heading"
        value={doc.heading}
        write={(value) => {
          if (doc.kind === "hero") doc.heading = value;
          else doc.heading = value || undefined;
          refresh();
        }}
      />
      {doc.kind === "cta" ? (
        <Field
          label="Button label"
          value={doc.label}
          write={(v) => {
            doc.label = v;
            refresh();
          }}
        />
      ) : (
        <Field
          label="Body"
          value={doc.body}
          write={(v) => {
            doc.body = v;
            refresh();
          }}
        />
      )}
    </>
  );
}
