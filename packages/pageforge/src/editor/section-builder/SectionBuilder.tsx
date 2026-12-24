"use client";

import { useState } from "react";

import { useMessages } from "@internal/config/i18n/react";
import type {
  PageForgeAsset,
  PageForgePageDraft,
  PageForgeSectionDraft,
  PageForgeSectionNode,
  PageForgeSectionTheme,
} from "@internal/types/page";
import { Button } from "@mystudio/ui/button";
import { ChevronRight, FileText, Trash2 } from "@mystudio/ui/icons";
import { MoveButtons } from "@mystudio/ui/sortable-list";
import { TextField } from "@mystudio/ui/text-field";

import { sectionName } from "../../document/pages/editor";
import { type BlockTarget, insertBlock, locate } from "../../document/sections/block-layout";
import { applySectionCommands } from "../../document/sections/commands";
import { sectionReferences } from "../../document/sections/identity";
import { BuilderDock } from "../shared/BuilderDock";
import {
  appearanceTools,
  type Category,
  isCategory,
  SpacingPicker,
  StylePicker,
} from "../shared/DesignFields";
import { type BlockFieldProps, NodeFields } from "./BlockFields";
import { BlockList, GroupLayouts, MoveBlock, NewBlocks } from "./BlockOutline";
import type { Dispatch } from "./ContentControls";
import { GroupCommands } from "./GroupFields";
import { HeadingOptions, RegionFields } from "./RegionOptions";
import { SectionCatalog } from "./SectionCatalog";
import { type SectionAssistant, SectionProposalReview } from "./SectionProposalReview";
import { MilestoneField } from "./TimeFields";

type Section = PageForgePageDraft["sections"][number];
type Assisted = { sectionAssistant?: SectionAssistant; revision: number };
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
  Pick<BlockFieldProps, "collections"> & {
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
      <SpacingPicker name="Section spacing" scope="section" theme={theme} write={changeTheme} />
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

function ContentFields({
  collections,
  run,
  proposal,
  assets,
  block,
  doc,
  refresh,
  openBlock,
}: BlockFieldProps & {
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
          <TextField
            label="Heading"
            onChange={(event) => {
              doc.header = { ...doc.header, title: event.currentTarget.value || undefined };
              refresh();
            }}
            value={doc.header?.title ?? ""}
          />
          <TextField
            label="Introduction"
            onChange={(event) => {
              doc.header = { ...doc.header, description: event.currentTarget.value };
              refresh();
            }}
            value={doc.header?.description ?? ""}
          />
          <HeadingOptions doc={doc} refresh={refresh} />
        </div>
      )}
      {block ? (
        <>
          <div className="flex flex-wrap gap-xs">
            <MoveButtons
              count={location?.siblings.length ?? 1}
              index={index}
              label={{ down: t.down, up: t.up }}
              move={move}
              text
              variant="outline"
            />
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
          <TextField
            label="Footer"
            onChange={(event) => {
              doc.footer = { ...doc.footer, supportingText: event.currentTarget.value };
              refresh();
            }}
            value={doc.footer?.supportingText ?? ""}
          />
          <RegionFields assets={assets} doc={doc} refresh={refresh} run={run} />
        </>
      )}
    </>
  ) : (
    <>
      <TextField
        label="Heading"
        onChange={(event) => {
          if (doc.kind === "hero") doc.heading = event.currentTarget.value;
          else doc.heading = event.currentTarget.value || undefined;
          refresh();
        }}
        value={doc.heading ?? ""}
      />
      {doc.kind === "cta" ? (
        <TextField
          label="Button label"
          onChange={(event) => {
            doc.label = event.currentTarget.value;
            refresh();
          }}
          value={doc.label}
        />
      ) : (
        <TextField
          label="Body"
          onChange={(event) => {
            doc.body = event.currentTarget.value;
            refresh();
          }}
          value={doc.body}
        />
      )}
    </>
  );
}
