"use client";

import { useState } from "react";

import { useMessages } from "@internal/config/i18n/react";
import type {
  PageForgeAsset,
  PageForgeCollectionProjection,
  PageForgePageDraft,
  PageForgeSectionDraft,
  PageForgeSectionNode,
  PageForgeSectionTheme,
} from "@internal/types/page";
import { pageForgeSectionBlocks, pageForgeSectionLimits } from "@internal/types/page";
import { Button } from "@mydevstudio/ui/button";
import {
  ChevronRight,
  Eye,
  EyeOff,
  FileText,
  Layers,
  LayoutGrid,
  Trash2,
  Type,
} from "@mydevstudio/ui/icons";
import { Label } from "@mydevstudio/ui/label";
import { SelectField, SelectItem } from "@mydevstudio/ui/select";
import { Switch } from "@mydevstudio/ui/switch";
import { Textarea } from "@mydevstudio/ui/textarea";

import { type BlockTarget, canNest, insertBlock, locate } from "../../sections/block-layout";
import { applySectionCommands } from "../../sections/commands";
import { sectionReferences } from "../../sections/identity";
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
import { BindingFields } from "./BindingFields";
import { ActionFields, Choice, type Dispatch, ItemControls, MediaFields } from "./ContentControls";
import { GroupCommands, GroupFields } from "./GroupFields";
import { HeadingOptions, RegionOptions } from "./RegionOptions";
import { type SectionAssistant, SectionProposalReview } from "./SectionProposalReview";
import { ServiceDetailsField, ServiceLayoutFields } from "./ServiceLayoutFields";
import { SurfaceFields } from "./SurfaceFields";
import { CountdownFields, MilestoneField } from "./TimeFields";

type Section = PageForgePageDraft["sections"][number];
type EditorProps = {
  collections?: readonly PageForgeCollectionProjection[];
  run: Dispatch;
};
type Assisted = { sectionAssistant?: SectionAssistant; revision: number };
type Collection = Extract<PageForgeSectionNode, { kind: "group" }>["collection"];
function TextOptions({
  node,
  refresh,
}: {
  node: Extract<PageForgeSectionNode, { kind: "text" }>;
  refresh: () => void;
}) {
  const { sectionBindings: inquiryLabels, sectionAuthoring: a } = useMessages().studio;
  return (
    <>
      <CountdownFields key={node.id} node={node} refresh={refresh} />
      {node.inquiry && (
        <>
          <Field
            label={inquiryLabels.inquiryRecipient}
            value={node.inquiry.recipient}
            write={(value) => {
              node.inquiry = value.trim() ? { recipient: value.trim() } : {};
              refresh();
            }}
          />
          {pageForgeSectionBlocks.text.shape.inquiry.safeParse(node.inquiry).success ? (
            <p className="text-sm text-muted-foreground">{inquiryLabels.inquiryHelp}</p>
          ) : (
            <p className="text-sm text-destructive" role="alert">
              {inquiryLabels.inquiryInvalid}
            </p>
          )}
        </>
      )}
      <Field
        label="Subheading"
        value={node.heading}
        write={(v) => {
          node.heading = v || undefined;
          refresh();
        }}
      />
      {!node.binding && (
        <>
          <Label className="flex items-center justify-between">
            {a.markdown}
            <Switch
              checked={node.format === "markdown"}
              onCheckedChange={(enabled) => {
                node.format = enabled ? "markdown" : undefined;
                refresh();
              }}
            />
          </Label>
          {node.format && <p className="text-sm text-muted-foreground">{a.markdownHelp}</p>}
        </>
      )}
    </>
  );
}
function CopyFields({
  node,
  collection,
  refresh,
}: {
  node: PageForgeSectionNode;
  collection?: Collection;
  refresh: () => void;
}) {
  const { sectionTools: t, sectionAuthoring: a } = useMessages().studio;
  const labels: Partial<Record<NonNullable<Collection>, readonly [string, string, string]>> = {
    facts: [a.label, a.value, a.details],
    metrics: [a.label, a.value, a.source],
    quotes: [a.attribution, a.credit, a.quote],
    steps: [a.step, a.description, a.details],
    timeline: [a.title, a.date, a.details],
  } as const;
  const semantic = collection ? labels[collection] : undefined;
  const body = node.kind === "service" ? node.item : node;
  return (
    <>
      {"title" in body && (
        <Field
          label={semantic?.[0] ?? a.title}
          value={body.title}
          write={(v) => {
            body.title = v;
            refresh();
          }}
        />
      )}
      {node.kind === "service" && (
        <Field
          label={a.description}
          value={node.item.meta}
          write={(v) => {
            node.item.meta = v;
            refresh();
          }}
        />
      )}
      {(node.kind === "service" || node.kind === "card" || node.kind === "text") && (
        <label>
          {semantic?.[2] ?? t.body}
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
      {collection === "steps" && node.kind === "card" && !node.binding && (
        <p className="text-sm text-muted-foreground">{a.codeHelp}</p>
      )}
      {node.kind === "service" && <ServiceDetailsField node={node} refresh={refresh} />}
      {node.kind === "card" && (
        <Field
          label={semantic?.[1] ?? a.description}
          value={node.description}
          write={(description) => {
            node.description = description;
            refresh();
          }}
        />
      )}
    </>
  );
}

function NodeFields({
  collection,
  collections,
  run,
  node,
  refresh,
  assets,
}: EditorProps & {
  assets: PageForgeAsset[];
  collection?: Collection;
  node: PageForgeSectionNode;
  refresh: () => void;
}) {
  const { sectionTools: t, sectionAuthoring: a } = useMessages().studio;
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
      <BindingFields collections={collections} node={node} refresh={refresh} />
      {node.kind === "text" && <TextOptions node={node} refresh={refresh} />}
      <CopyFields collection={collection} node={node} refresh={refresh} />
      {node.kind === "group" && <GroupFields group={node} refresh={refresh} />}
      {(node.kind === "card" || node.kind === "service") && (
        <>
          <SurfaceFields
            kind="card"
            value={node.card}
            write={(value) => {
              node.card = value;
              refresh();
            }}
          />
          <details>
            <summary>{t.media}</summary>
            <MediaFields
              assets={assets}
              media={node.media}
              write={(media) => {
                node.media = media;
                refresh();
              }}
            />
          </details>
          <details>
            <summary>{t.linkSettings}</summary>
            <ActionFields
              card={node.kind === "card"}
              items={node.actions}
              ownerId={node.id}
              refresh={refresh}
              run={run}
            />
          </details>
        </>
      )}
      {node.kind === "media" && (
        <MediaFields
          assets={assets}
          media={node.media}
          required
          write={(media) => {
            if (media) node.media = media;
            refresh();
          }}
        />
      )}
      {node.kind === "video" && (
        <>
          <MediaFields
            assets={assets}
            label={a.poster}
            media={node.poster}
            write={(media) => {
              node.poster = media;
              refresh();
            }}
          />
          <Field
            label={t.video}
            value={node.youtubeId}
            write={(value) => {
              node.youtubeId = value;
              refresh();
            }}
          />
        </>
      )}
      {node.kind === "links" && (
        <>
          <Choice
            choices={pageForgeSectionBlocks.links.shape.layout.unwrap().options}
            empty={t.default}
            label={a.linksLayout}
            value={node.layout}
            write={(value) => {
              node.layout = pageForgeSectionBlocks.links.shape.layout.parse(value || undefined);
              refresh();
            }}
          />
          <ActionFields
            items={node.items}
            ownerId={node.id}
            refresh={refresh}
            run={run}
            slot="items"
          />
        </>
      )}
      {(node.kind === "faq" || node.kind === "gallery") && (
        <ListFields assets={assets} node={node} refresh={refresh} run={run} />
      )}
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
  collections,
  sectionAssistant,
  revision,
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
}: Assisted &
  Pick<EditorProps, "collections"> & {
    insertBelow: (section: PageForgeSectionDraft) => void;
    assetUrl: (id: string) => string;

    selected?: string;
    openBlock: (id?: string) => void;
    target?: BlockTarget;
    panel: SectionPanel;
    setPanel: (panel: SectionPanel) => void;
    section: Section;
    assets: PageForgeAsset[];
    preview: (draft: Section, theme?: PageForgeSectionTheme, blockId?: string) => void;
    placementTheme?: PageForgeSectionTheme;
  }) {
  const t = useMessages().studio.sectionTools;
  const [problem, setProblem] = useState(false);
  const draft = structuredClone(section);
  const doc = draft.document;
  const refresh = () => {
    setProblem(false);
    preview(draft, placementTheme);
  };
  const available = assets.find((a) => a.status !== "revoked");
  const run: Dispatch = (commands, focus = selected) => {
    if (doc.kind !== "composition") return false;
    try {
      const next = applySectionCommands({ document: doc, id: draft.id }, commands);
      preview(next, placementTheme, focus);
      setProblem(false);
      return true;
    } catch {
      setProblem(true);
      return false;
    }
  };
  function insert(node: PageForgeSectionNode) {
    if (doc.kind !== "composition") return;
    const focus = node.kind === "group" ? (node.children[0]?.id ?? node.id) : node.id;
    if (!target) {
      if (!run([{ index: doc.content.length, node, parentId: null, type: "insert" }], focus))
        return;
    } else {
      if (node.kind === "group") return;
      insertBlock(doc.content, node, target);
      if (!locate(doc.content, node.id)) {
        setProblem(true);
        return;
      }
      preview(draft, placementTheme, node.id);
    }
    openBlock(focus);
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
      <GroupLayouts doc={doc} refresh={refresh} />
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
          const first = sample.document.content[0]?.id;
          if (
            run(
              sample.document.content.map((node, index) => ({
                index: doc.content.length + index,
                node,
                parentId: null,
                type: "insert",
              })),
              first,
            )
          )
            openBlock(first);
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
      {problem && <p role="alert">{t.failed}</p>}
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
        <NewBlocks allowGroups={!target} available={available} insert={insert} />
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
          collections={collections}
          doc={doc}
          openBlock={openBlock}
          proposal={
            sectionAssistant &&
            doc.kind === "composition" &&
            !block && (
              <SectionProposalReview
                assistant={sectionAssistant}
                onApply={(next) => preview(next, placementTheme)}
                revision={revision}
                section={{ document: doc, id: section.id }}
              />
            )
          }
          refresh={refresh}
          run={run}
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

function blockTitle(node: PageForgeSectionNode) {
  if (node.kind === "service") return node.item.title;
  if (node.kind === "text") return node.heading || "Text";
  if (node.kind === "card") return node.title || node.kind;
  if (node.kind === "group" && node.collection) return node.collection;
  return node.kind;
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
        const title = blockTitle(node);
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
  collections,
  run,
  proposal,
  assets,
  block,
  doc,
  refresh,
  openBlock,
}: EditorProps & {
  proposal?: React.ReactNode;
  assets: PageForgeAsset[];

  block?: PageForgeSectionNode;
  doc: Section["document"];
  refresh: () => void;
  openBlock: (key?: string) => void;
}) {
  const t = useMessages().studio.sectionTools;
  const location = block && doc.kind === "composition" ? locate(doc.content, block.id) : undefined;
  const index = location?.siblings.indexOf(location.node) ?? 0;
  function move(delta: number) {
    if (location)
      run([
        {
          id: location.node.id,
          index: index + delta,
          parentId: location.parent?.id ?? null,
          type: "move",
        },
      ]);
  }
  return doc.kind === "composition" ? (
    <>
      {block ? (
        <Button data-menu-row="" onClick={() => openBlock()} variant="outline">
          <FileText />
          All content
        </Button>
      ) : (
        <div className="grid gap-sm" data-section-regions="">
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
          <HeadingOptions doc={doc} refresh={refresh} />
        </div>
      )}
      {block ? (
        <>
          <div className="flex flex-wrap gap-xs">
            <Button disabled={!index} onClick={() => move(-1)} size="sm" variant="outline">
              {t.up}
            </Button>
            <Button
              disabled={index + 1 === (location?.siblings.length ?? 1)}
              onClick={() => move(1)}
              size="sm"
              variant="outline"
            >
              {t.down}
            </Button>
            <Button
              onClick={() => {
                const previous = sectionReferences(block).id;
                const ids = previous.map(() => crypto.randomUUID());
                const next = ids[previous.indexOf(block.id)];
                if (next && run([{ id: block.id, ids, type: "duplicate" }], next)) openBlock(next);
              }}
              size="sm"
              variant="outline"
            >
              {t.duplicate}
            </Button>
          </div>
          <MoveBlock block={block} nodes={doc.content} parentId={location?.parent?.id} run={run} />
          {location && <GroupCommands location={location} openBlock={openBlock} run={run} />}
          {block.kind === "card" && location?.parent?.collection === "timeline" && (
            <MilestoneField node={block} refresh={refresh} siblings={location.siblings} />
          )}
          <NodeFields
            assets={assets}
            collection={location?.parent?.collection}
            collections={collections}
            node={block}
            refresh={refresh}
            run={run}
          />
          {block.kind === "group" && (
            <BlockList nodes={block.children} openBlock={openBlock} refresh={refresh} />
          )}
          <Button
            onClick={() => {
              if (run([{ id: block.id, type: "remove" }])) {
                openBlock();
                requestAnimationFrame(() =>
                  document.querySelector<HTMLInputElement>("[data-section-regions] input")?.focus(),
                );
              }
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
      {proposal}
      {!block && (
        <>
          <Field
            label="Footer"
            value={doc.footer?.supportingText}
            write={(supportingText) => {
              doc.footer = { ...doc.footer, supportingText };
              refresh();
            }}
          />
          <RegionFields assets={assets} doc={doc} refresh={refresh} run={run} />
        </>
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

function RegionFields({
  doc,
  assets,
  run,
  refresh,
}: {
  doc: PageForgeSectionDraft["document"];
  assets: PageForgeAsset[];
  run: Dispatch;
  refresh: () => void;
}) {
  const t = useMessages().studio.sectionTools;
  function region(slot: "header" | "footer" | "cover") {
    return (
      <Label className="flex items-center justify-between" key={slot}>
        {t[slot]}
        <Switch
          checked={doc[slot]?.enabled !== false}
          onCheckedChange={(enabled) => run([{ enabled, slot, type: "visibility" }])}
        />
      </Label>
    );
  }
  return (
    <>
      <details>
        <summary>{t.layout}</summary>
        <div className="grid gap-sm">
          <Field
            label={t.name}
            value={doc.name}
            write={(name) => {
              doc.name = name || undefined;
              refresh();
            }}
          />
          <Field
            label={t.anchor}
            value={doc.anchor}
            write={(anchor) => {
              doc.anchor = anchor.replace(/^#/, "") || undefined;
              refresh();
            }}
          />
          <Choice
            choices={["left", "center", "right"]}
            empty={t.default}
            label={t.align}
            value={doc.alignment}
            write={(v) => {
              doc.alignment = v === "left" || v === "center" || v === "right" ? v : undefined;
              refresh();
            }}
          />
          <Choice
            choices={["contained", "full"]}
            empty={t.default}
            label={t.width}
            value={doc.width}
            write={(v) => {
              doc.width = v === "contained" || v === "full" ? v : undefined;
              refresh();
            }}
          />
          {region("header")}
          {region("footer")}
          <MediaFields
            assets={assets}
            label={t.coverImage}
            media={doc.cover}
            write={(media) => {
              doc.cover = media ? { ...media, enabled: doc.cover?.enabled ?? true } : undefined;
              refresh();
            }}
          />
          {doc.cover && region("cover")}
        </div>
      </details>
      <SurfaceFields
        assets={assets}
        kind="background"
        value={doc.background}
        write={(value) => {
          doc.background = value;
          refresh();
        }}
      />
      <details>
        <summary>{t.linkSettings}</summary>
        {(["header", "footer"] as const).map((slot) => (
          <fieldset key={slot}>
            <legend>{slot === "header" ? t.headerActions : t.footerActions}</legend>
            <RegionOptions doc={doc} refresh={refresh} slot={slot} />
            <ActionFields
              createOwner={!doc[slot]}
              items={doc[slot]?.actions}
              ownerId={slot}
              refresh={refresh}
              run={run}
            />
          </fieldset>
        ))}
        <fieldset>
          <legend>{t.footerLinks}</legend>
          <ActionFields
            createOwner={!doc.footer}
            items={doc.footer?.links}
            ownerId="footer"
            refresh={refresh}
            run={run}
            slot="links"
          />
        </fieldset>
      </details>
    </>
  );
}

function ListFields({
  node,
  assets,
  run,
  refresh,
}: {
  node: Extract<PageForgeSectionNode, { kind: "faq" | "gallery" }>;
  assets: PageForgeAsset[];
  run: Dispatch;
  refresh: () => void;
}) {
  const labels = useMessages().studio.sectionLayouts;
  const available = assets.find((a) => a.status !== "revoked");
  const t = useMessages().studio.sectionTools;
  return (
    <>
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
      {node.kind === "faq" &&
        node.items.map((item, index) => (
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
            <details>
              <summary>{t.media}</summary>
              <MediaFields
                assets={assets}
                media={item.media}
                write={(media) => {
                  item.media = media;
                  refresh();
                }}
              />
            </details>
            <details>
              <summary>{t.linkSettings}</summary>
              <ActionFields
                items={item.links}
                ownerId={item.id}
                refresh={refresh}
                run={run}
                slot="links"
              />
            </details>
            <ItemControls count={node.items.length} index={index} item={item} run={run} />
          </div>
        ))}
      {node.kind === "faq" && (
        <Button
          onClick={() =>
            run([
              {
                index: node.items.length,
                item: { answer: "", id: crypto.randomUUID(), question: t.newQuestion },
                ownerId: node.id,
                slot: "items",
                type: "insert-item",
              },
            ])
          }
          variant="outline"
        >
          {t.addFaq}
        </Button>
      )}
      {node.kind === "gallery" &&
        node.images.map((item, index) => (
          <div key={item.id}>
            <MediaFields
              assets={assets}
              media={item}
              required
              write={(media) => {
                if (media) Object.assign(item, media);
                refresh();
              }}
            />
            <ItemControls count={node.images.length} index={index} item={item} run={run} />
          </div>
        ))}
      {node.kind === "gallery" && available && (
        <Button
          onClick={() =>
            run([
              {
                index: node.images.length,
                item: { alt: available.label, assetId: available.id, id: crypto.randomUUID() },
                ownerId: node.id,
                slot: "images",
                type: "insert-item",
              },
            ])
          }
          variant="outline"
        >
          {t.addPhoto}
        </Button>
      )}
    </>
  );
}

function NewBlocks({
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
      <Button
        onClick={() => insert({ body: "", id: crypto.randomUUID(), kind: "text" })}
        variant="outline"
      >
        <Type /> {a.addText}
      </Button>
      <Button
        onClick={() => insert({ id: crypto.randomUUID(), kind: "card", title: a.newCard })}
        variant="outline"
      >
        <LayoutGrid /> {a.addCard}
      </Button>
      <Button
        onClick={() =>
          insert({ id: crypto.randomUUID(), item: { title: a.newService }, kind: "service" })
        }
        variant="outline"
      >
        {a.addService}
      </Button>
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
          <Field label={t.videoTitle} value={name} write={setName} />
          <Field label={t.video} value={video} write={setVideo} />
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

function MoveBlock({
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
  const groups = outline(nodes)
    .filter((node) => node.kind === "group")
    .filter((node) => node.id !== block.id);
  if (!groups.length) return null;
  return (
    <Label className="grid gap-xs text-sm">
      {t.moveTo}
      <SelectField
        aria-label={t.moveTo}
        className="w-full"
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
    </Label>
  );
}

function GroupLayouts({ doc, refresh }: { doc: Section["document"]; refresh: () => void }) {
  if (doc.kind !== "composition") return null;
  return outline(doc.content)
    .filter((node) => node.kind === "group")
    .map((node, index) => (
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
