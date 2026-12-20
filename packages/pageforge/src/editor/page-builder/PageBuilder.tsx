"use client";

import styles from "./design-builder.module.css";

import { useEffect, useLayoutEffect, useRef, useState } from "react";

import { useMessages } from "@internal/config/i18n/react";
import {
  type PageForgeAsset,
  type PageForgeCollectionProjection,
  type PageForgeDraft,
  type PageForgePageDraft,
  type PageForgeSectionDraft,
  type PageForgeSectionNode,
  type PageForgeSectionTheme,
  type PageForgeSettings,
  pageForgePageDraftSchema,
} from "@internal/types/page";
import { Button } from "@mydevstudio/ui/button";
import {
  ArrowLeft,
  ChevronDown,
  ChevronRight,
  CircleHelp,
  Columns2,
  Copy,
  Eye,
  FileText,
  Images,
  Layers,
  LayoutGrid,
  PanelRightClose,
  PanelsTopLeft,
  PanelTop,
  Plus,
  Redo2,
  Trash2,
  Type,
  Undo2,
} from "@mydevstudio/ui/icons";
import {
  type PreviewAppearance,
  type PreviewDevice,
  PreviewToolbar,
} from "@mydevstudio/ui/preview-toolbar";
import { Slider } from "@mydevstudio/ui/slider";
import { Switch } from "@mydevstudio/ui/switch";

import { pageEditor as model } from "../../pages/editor";
import type { GroupEdit, InsertTarget as Target } from "../../pages/group-edits";
import type { DraftHistory } from "../../sections/history";
import { useSystemPageForgeTheme } from "../original/page-theme/PageForgeTheme";
import type { CanvasTools } from "../preview/canvas-layout";
import { PageDocument } from "../preview/PageDocument";
import { type BlockTarget, SectionBuilder, type SectionPanel } from "../section-builder";
import {
  type SectionAssistant,
  SectionProposalReview,
} from "../section-builder/SectionProposalReview";
import { BuilderDock, MoveButtons } from "../shared/BuilderDock";
import { CanvasActions, ResizeHandle } from "../shared/CanvasControls";
import {
  appearanceTools,
  type Category,
  Field,
  LayoutSample,
  SpacingPicker,
  StylePicker,
  sectionName,
  ThemeParents,
} from "../shared/DesignFields";
import { SectionCatalog } from "../shared/SectionCatalog";
import { CombineColumns, MoveSection, usePlacementDrag } from "./GroupControls";
import { PageDesign, RowDesign } from "./RowDesign";
import { SaveConflict, type SavedDesign } from "./SaveConflict";

type Page = PageForgePageDraft;
type Update = GroupEdit | ((draft: Page) => void);
type Section = Page["sections"][number];
type Edit = { section: Section; theme?: PageForgeSectionTheme; blockId?: string };
export type PageBuilderProps = {
  sectionAssistant?: SectionAssistant;
  initial: PageForgeDraft;
  snapshot: { page: Page; base: number | null; revision: number } | null;
  links: { site: string; original: string; preview: string; release: string };
  navigationLabels: Record<string, string>;
  assetUrl: (id: string) => string;
  pageId: string;
  settings: PageForgeSettings;
  assets: PageForgeAsset[];
  /** Read-only summaries authorized by the host for the current page. */
  collections?: readonly PageForgeCollectionProjection[];

  save: (
    base: number,
    revision: number,
    body: string,
  ) => Promise<{ error: string } | { revision: number } | { conflict: SavedDesign }>;
};
const sectionIcons = { faq: CircleHelp, gallery: Images, services: LayoutGrid, text: Type };
function designStatus(editing: Section | undefined, saved: boolean) {
  if (editing) return "Finish this section to save the page.";
  return saved ? "Saved draft" : "Unsaved changes";
}

function isStale(snapshot: PageBuilderProps["snapshot"], revision: number, confirmed: boolean) {
  return snapshot !== null && snapshot.base !== revision && !confirmed;
}

// Undo restores immutable snapshots, but the history limit can evict the original.
function hasSectionEdits(selection?: Edit, original?: Edit) {
  return selection?.section !== original?.section || selection?.theme !== original?.theme;
}

function useUnsavedWarning(
  page: Page,
  saved: Page | undefined,
  revision: number,
  sectionChanged: boolean,
) {
  const [initialPage] = useState(page);
  // An untouched first design has no saved snapshot. A conflict can also clear it.
  const pageChanged = saved ? saved !== page : !!revision || page !== initialPage;
  const unsaved = sectionChanged || pageChanged;
  useEffect(() => {
    if (!unsaved) return;
    const warn = (event: BeforeUnloadEvent) => event.preventDefault();
    window.addEventListener("beforeunload", warn);
    return () => window.removeEventListener("beforeunload", warn);
  }, [unsaved]);
}

export function PageBuilder(props: PageBuilderProps) {
  return <PageSession key={JSON.stringify([props.links.site, props.pageId])} {...props} />;
}

function PageSession({
  sectionAssistant,
  initial,
  snapshot,
  links,
  settings,
  assets,
  collections,
  pageId,
  assetUrl,
  navigationLabels,
  save,
}: PageBuilderProps) {
  const system = useSystemPageForgeTheme();
  const t = useMessages().studio.sectionTools;
  const {
    createHistory,
    groupOriginal,
    placementFor,
    updateSection,
    recordChange,
    removeSection,
    undo,
    redo,
  } = model;
  const [history, setHistory] = useState(() =>
    createHistory(snapshot?.page ?? groupOriginal(initial)),
  );
  const [saved, setSaved] = useState<Page | undefined>(snapshot?.page);
  const [conflict, setConflict] = useState<SavedDesign>();
  const [revision, setRevision] = useState(snapshot?.revision ?? 0);
  const [session, setSession] = useState<DraftHistory<Edit>>();
  const [originalEdit, setOriginalEdit] = useState<Edit>();
  const selection = session?.present;
  const textGesture = useRef<string | undefined>(undefined);
  const canvas = useRef<HTMLElement>(null);
  const editing = selection?.section;
  const returnTo = useRef<string | undefined>(undefined);
  useLayoutEffect(() => {
    if (editing || !returnTo.current) return;
    const trigger = canvas.current?.querySelector<HTMLButtonElement>(
      `[data-design-item="${returnTo.current}"] > button[aria-label="Edit section"]`,
    );
    returnTo.current = undefined;
    (trigger ?? canvas.current)?.focus({ preventScroll: true });
  }, [editing]);
  const [selectedBlock, setSelectedBlock] = useState<string>();
  const [blockTarget, setBlockTarget] = useState<BlockTarget>();
  function openBlock(id?: string) {
    setBlockTarget(undefined);
    setSelectedBlock(id);
    setSectionPanel("content");
  }
  const [sectionPanel, setSectionPanel] = useState<SectionPanel>("content");
  const [panel, setPanel] = useState<Panel>(null);
  const [full, setFull] = useState(false);
  const [device, setDevice] = useState<PreviewDevice>("desktop");
  const [appearance, setAppearance] = useState<PreviewAppearance>();

  const [live, setLive] = useState<Page>();
  const [message, setMessage] = useState("");
  const [ready, setReady] = useState(false);
  useEffect(() => setReady(true), []);
  const [saving, setSaving] = useState(false);
  const previewMode = appearance ?? (settings.theme === "system" ? system : settings.theme);
  const busy = !ready || saving;
  const pageLocked = busy || !!editing;
  const [target, setTarget] = useState<Target>();
  const page = history.present;
  const [confirmed, setConfirmed] = useState(false);
  const [beforeAdd, setBeforeAdd] = useState<typeof history>();
  const stale = isStale(snapshot, initial.revision, confirmed);
  const sectionChanged = hasSectionEdits(selection, originalEdit);
  useUnsavedWarning(page, saved, revision, sectionChanged);

  function selectSection(key: string) {
    if (editing?.id === key) {
      setSectionPanel("content");
      return;
    }
    if (editing && !finishSection(true)) return;
    openSection(page.sections.find((section) => section.id === key));
  }
  function openSection(section: Section | undefined, source = page) {
    setPanel(null);
    setTarget(undefined);
    openBlock();
    setMessage("");
    const original = section && {
      section,
      theme: placementFor(source, section.id)?.presentation.theme,
    };
    setOriginalEdit(original);
    setSession(original && createHistory(original));
  }
  function change(update: Update, origin = history, source = page) {
    let draft: Page;
    try {
      if (typeof update === "function") {
        draft = structuredClone(source);
        update(draft);
        const parsed = pageForgePageDraftSchema.safeParse(draft);
        if (!parsed.success) {
          setMessage(parsed.error.issues[0]?.message ?? "Check section fields");
          return false;
        }
        draft = parsed.data;
      } else {
        draft = model.applyGroupEdits(source, [update]);
      }
    } catch {
      setMessage(t.moveFailed);
      return false;
    }
    const next = recordChange(origin, draft);
    setHistory(next);
    setTarget(undefined);
    setMessage("");
    return next;
  }
  function finishSection(apply: boolean, returnFocus = false) {
    if (!editing) return false;
    if (!apply && beforeAdd) setHistory(beforeAdd);
    const next =
      apply && sectionChanged
        ? change((d) => updateSection(d, editing, selection?.theme), beforeAdd ?? history)
        : history;
    if (!next) {
      setSectionPanel("content");
      return false;
    }
    setLive(undefined);
    setOriginalEdit(undefined);
    setSession(undefined);
    setBeforeAdd(undefined);
    setMessage("");
    if (returnFocus) returnTo.current = editing.id;
    return next;
  }
  function insertBelow(section: PageForgeSectionDraft) {
    if (!editing) return;
    const row = page.document.groups.find((group) =>
      group.slots.some((slot) =>
        slot.placements.some((placement) => placement.sectionId === editing.id),
      ),
    );
    if (!row) return;
    const origin = finishSection(true);
    if (origin) insertSection(section, { rowId: row.id, side: "below" }, origin);
  }
  function add(kind: "text" | "services" | "faq" | "gallery") {
    insertSection(model.createStarterSection(assets, kind));
  }
  function insertSection(section: PageForgeSectionDraft, position = target, origin = history) {
    addAndEdit({ section, target: position, type: "insertSection" }, origin);
  }
  function addAndEdit(
    op: Extract<GroupEdit, { type: "duplicate" | "insertSection" }>,
    origin = history,
  ) {
    const added = change(op, origin, origin.present);
    if (added) {
      setBeforeAdd(origin);
      openSection(added.present.sections.at(-1), added.present);
    }
  }
  function showEdit({ section, theme }: Edit) {
    const draft = structuredClone(page);
    updateSection(draft, section, theme);
    const check = pageForgePageDraftSchema.safeParse(draft);
    if (check.success) setLive(check.data);
    setMessage(check.success ? "" : (check.error.issues[0]?.message ?? "Check section fields"));
  }
  function preview(section: Section, theme?: PageForgeSectionTheme, blockId = selectedBlock) {
    if (!session) return;
    const next = { blockId, section, theme };
    const gesture = textGesture.current;
    setSession(
      recordChange(
        { ...session, present: { ...session.present, blockId: selectedBlock } },
        next,
        gesture
          ? { field: "content", gesture, kind: "text", target: selectedBlock ?? section.id }
          : undefined,
      ),
    );
    showEdit(next);
  }
  function stepHistory(direction: "undo" | "redo") {
    if (session) {
      const next = direction === "undo" ? undo(session) : redo(session);
      setSession(next);
      openBlock(next.present.blockId);
      showEdit(next.present);
    } else {
      setHistory(direction === "undo" ? undo(history) : redo(history));
      setTarget(undefined);
      setMessage("");
    }
  }
  function changeBlock(
    id: string,
    update: (node: PageForgeSectionNode, content: PageForgeSectionNode[]) => void,
  ) {
    if (!editing) return;
    const draft = structuredClone(editing);
    if (draft.document.kind !== "composition") return;
    const content = draft.document.content;
    const match = model.blocks.locate(content, id);
    if (!match) return;
    update(match.node, content);
    preview(draft, selection?.theme);
  }
  function canvasTools(): CanvasTools | undefined {
    if (busy || full) return;
    if (editing) {
      const doc = editing.document;
      if (doc.kind !== "composition") return;
      return {
        blocks: {
          block: (node) => {
            const sides = model.blocks.sides(doc.content, node.id);
            return (
              <>
                <CanvasActions
                  hide={() =>
                    changeBlock(node.id, (item) => {
                      item.enabled = false;
                    })
                  }
                  insert={(side) => {
                    setSelectedBlock(node.id);
                    setBlockTarget({ id: node.id, side });
                    setSectionPanel("add");
                  }}
                  kind="block"
                  remove={() =>
                    changeBlock(node.id, (_, nodes) => model.blocks.removeBlock(nodes, node.id))
                  }
                  sides={sides}
                />
                <ResizeHandle
                  commit={(size) =>
                    changeBlock(node.id, (item) => {
                      item.minHeight = size;
                    })
                  }
                  label="Resize block height"
                  value={node.minHeight}
                />
              </>
            );
          },
          selected: selectedBlock,
          split: (group, percent) => (
            <ResizeHandle
              columns
              commit={(size) =>
                changeBlock(group.id, (item) => {
                  if (item.kind === "group") item.leftPercent = size;
                })
              }
              label="Resize block columns"
              value={percent}
            />
          ),
        },
      };
    }
    const rows = page.document.groups;
    return {
      row: (row) => {
        const resize = (field: "minHeight" | "leftPercent", size: number) =>
          change({ changes: { [field]: size }, rowId: row.id, type: "layout" });
        return (
          <>
            <ResizeHandle
              commit={(size) => resize("minHeight", size)}
              label="Resize row height"
              value={typeof row.minHeight === "number" ? row.minHeight : undefined}
            />
            {row.slots.length === 2 && (
              <ResizeHandle
                columns
                commit={(size) => resize("leftPercent", size)}
                label="Resize page columns"
                value={row.leftPercent}
              />
            )}
          </>
        );
      },
      section: (key) => {
        const row = rows.find((row) =>
          row.slots.some((slot) => slot.placements.some((p) => p.sectionId === key)),
        );
        if (!row) return null;
        return (
          <CanvasActions
            hide={() =>
              change((d) => {
                const placement = placementFor(d, key);
                if (placement) placement.visible = false;
              })
            }
            insert={(side) => {
              setTarget({ rowId: row.id, side });
              setPanel("add");
            }}
            kind="section"
            remove={() => change((d) => removeSection(d, key))}
            sides={
              row.slots.length === 2 ? ["above", "below"] : ["above", "below", "left", "right"]
            }
          />
        );
      },
    };
  }
  async function persist() {
    setSaving(true);
    setMessage("");
    try {
      const result = await save(initial.revision, revision, JSON.stringify(page));
      if ("error" in result) setMessage(result.error);
      else if ("conflict" in result) {
        setSaved(undefined);
        setConflict(result.conflict);
      } else {
        setSaved(page);
        setRevision(result.revision);
        setMessage("All changes saved");
      }
    } catch {
      setMessage("Could not save. Check your connection and try again.");
    } finally {
      setSaving(false);
    }
  }
  function resolveConflict(choice: "load" | "keep" | "dismiss") {
    setConflict(undefined);
    if (!conflict || choice === "dismiss") return;
    setSaved(conflict.page);
    setRevision(conflict.revision);
    if (choice === "load") {
      setHistory(recordChange(history, conflict.page));
      setPanel(null);
      setTarget(undefined);
    }
  }
  return (
    <main
      className={styles.studio}
      id="admin-content"
      onBlurCapture={() => {
        textGesture.current = undefined;
      }}
      onFocusCapture={({ target }) => {
        textGesture.current = target.matches("input:not([type=checkbox]), textarea")
          ? crypto.randomUUID()
          : undefined;
      }}
    >
      <SaveConflict mine={page} resolve={resolveConflict} saved={conflict} />
      <header className="flex flex-wrap items-center gap-sm">
        <Button aria-label="Back to Site Builder" href={links.site} variant="link">
          <ArrowLeft /> <span>Site Builder</span>
        </Button>
        <h1 className="mr-auto text-xl font-semibold">
          {editing ? "Section design" : "Page design"} · {page.document.title}
        </h1>
        <Button
          aria-label="Undo"
          disabled={busy || !(session ?? history).past.length}
          onClick={() => stepHistory("undo")}
          presentation="icon"
          variant="outline"
        >
          <Undo2 />
        </Button>
        <Button
          aria-label="Redo"
          disabled={busy || !(session ?? history).future.length}
          onClick={() => stepHistory("redo")}
          presentation="icon"
          variant="outline"
        >
          <Redo2 />
        </Button>
        {editing && (
          <>
            <Button onClick={() => finishSection(false, true)} variant="outline">
              Cancel
            </Button>
            <Button onClick={() => finishSection(true, true)}>Done</Button>
          </>
        )}
        <DesignActions
          disabled={pageLocked || !!stale}
          editing={!!editing}
          full={full}
          links={links}
          persist={persist}
          saved={saved === page}
          saving={saving}
          toggle={() => setFull(!full)}
        />
      </header>
      {!revision && (
        <p>
          Saving opens this page in Page design from now on. Check the new row layout before saving.{" "}
          <Button href={links.original} variant="link">
            Return to original editor
          </Button>
        </p>
      )}
      {stale && (
        <p role="alert">
          The original page changed. Review both versions before replacing your design.{" "}
          <Button
            onClick={() => {
              setConfirmed(true);
              setSaved(undefined);
              setMessage("Confirm the reviewed design by saving again.");
            }}
          >
            Keep this design over the changed source
          </Button>
        </p>
      )}
      <p role="status">{message || designStatus(editing, saved === page)}</p>
      <div className={styles.workspace} data-full={full}>
        <ThemeParents.Provider
          value={{
            blockId: selectedBlock,
            page,
            section: editing,
            site: {
              ...settings.appearance,
              mode: previewMode,
            },
          }}
        >
          {editing ? (
            <SectionBuilder
              assets={assets}
              assetUrl={assetUrl}
              collections={collections}
              insertBelow={insertBelow}
              key={editing.id}
              openBlock={openBlock}
              panel={sectionPanel}
              placementTheme={selection?.theme}
              preview={preview}
              revision={revision}
              section={editing}
              sectionAssistant={sectionAssistant}
              selected={selectedBlock}
              setPanel={(next) => {
                setBlockTarget(undefined);
                if (next === "content") setSelectedBlock(undefined);
                setSectionPanel(next);
              }}
              target={blockTarget}
            />
          ) : (
            <PagePanels
              add={add}
              assets={assets}
              assetUrl={assetUrl}
              busy={busy}
              change={change}
              duplicate={(placementId) => addAndEdit({ placementId, type: "duplicate" })}
              insertSection={insertSection}
              openSection={openSection}
              page={page}
              panel={panel}
              revision={revision}
              sectionAssistant={sectionAssistant}
              setPanel={setPanel}
              setTarget={setTarget}
              target={target}
            />
          )}
        </ThemeParents.Provider>
        <section aria-label="Page canvas" className={styles.canvas} ref={canvas} tabIndex={-1}>
          <div data-frame="">
            <div data-panel-title="">
              <PanelsTopLeft size={16} /> {page.document.title} <small>Private draft</small>
            </div>
            <PreviewToolbar
              appearance={previewMode}
              device={device}
              onAppearanceChange={setAppearance}
              onDeviceChange={setDevice}
            />
          </div>
          <div
            data-device={device}
            onClickCapture={(event) => {
              const target = event.target;
              if (
                busy ||
                full ||
                !(target instanceof Element) ||
                target.closest("button, input, select, textarea, summary, [data-resize]")
              )
                return;
              const key = target.closest<HTMLElement>("[data-design-item]")?.dataset.designItem;
              if (key) {
                event.preventDefault();
                const block = target.closest<HTMLElement>("[data-block]")?.dataset.block;
                if (editing?.id === key) openBlock(block);
                else selectSection(key);
              }
            }}
          >
            <PageDocument
              assets={assets.map((a) => a.id)}
              assetUrl={assetUrl}
              collections={collections}
              content={live ?? page}
              device={device}
              editingId={editing?.id}
              editSection={!busy && !full ? selectSection : undefined}
              embedded
              hrefForPage={() => undefined}
              navigationLabels={navigationLabels}
              ownerPreview
              pageId={pageId}
              settings={{ ...settings, theme: appearance ?? settings.theme }}
              tools={canvasTools()}
            />
          </div>
        </section>
      </div>
    </main>
  );
}

type Panel = "catalog" | "add" | "outline" | "page" | Category | null;
function pagePanelTitle(panel: Panel, page: Page, target?: Target) {
  switch (panel) {
    case "catalog":
      return "Section catalog";
    case "add":
      return target
        ? `Add ${target.side} row ${page.document.groups.findIndex((g) => g.id === target.rowId) + 1}`
        : "Add section";
    case "outline":
      return "Page layout";
    case "page":
      return "Page settings";
    default:
      return `Page ${panel}`;
  }
}

function ColumnWidth({
  row,
  page,
  change,
}: {
  row: Page["document"]["groups"][number];
  page: Page;
  change: (update: GroupEdit) => void;
}) {
  const width = row.leftPercent ?? 50;
  return (
    <div className="grid gap-xs text-sm">
      Left column {width}%
      <Slider
        aria-label="Left column width"
        max={75}
        min={25}
        onValueChange={([value]) => {
          if (value !== undefined)
            change({ changes: { leftPercent: value }, rowId: row.id, type: "layout" });
        }}
        value={[width]}
      />
      <CombineColumns change={change} page={page} row={row} />
    </div>
  );
}

function PagePanels({
  sectionAssistant,
  revision,
  assetUrl,
  insertSection,
  add,
  assets,
  busy,
  change,
  duplicate,
  openSection,
  page,
  panel,
  setPanel,
  setTarget,
  target,
}: {
  assetUrl: PageBuilderProps["assetUrl"];
  sectionAssistant?: SectionAssistant;
  revision: number;
  insertSection: (draft: PageForgeSectionDraft, position?: Target) => void;
  add: (kind: keyof typeof sectionIcons) => void;
  assets: PageBuilderProps["assets"];
  busy: boolean;
  change: (update: Update) => void;
  duplicate: (placementId: string) => void;
  openSection: (section: Section) => void;
  page: Page;
  panel: Panel;
  setPanel: (value: Panel) => void;
  setTarget: (target: Target | undefined) => void;
  target?: Target;
}) {
  const { removeSection, placementFor } = model;
  const t = useMessages().studio.sectionTools;
  const drag = usePlacementDrag(change);
  function changeTheme(theme: PageForgeSectionTheme) {
    change((d) => {
      d.document.theme = theme;
    });
  }
  const layout = (
    <div className="grid min-w-0 gap-md">
      <SpacingPicker name="Page spacing" theme={page.document.theme} write={changeTheme} />
      <p className="text-sm text-muted-foreground">
        Rows and sections follow this spacing unless you override it.
      </p>
      <PageDesign change={change} document={page.document} />
      {page.document.groups.length > 0 && <h3>Row layouts</h3>}
      {page.document.groups.map((row, index) => {
        const labels = row.slots.flatMap((slot) =>
          slot.placements.map((placement) => {
            const item = page.sections.find((section) => section.id === placement.sectionId);
            return item && sectionName(item);
          }),
        );
        return (
          <details className="min-w-0 rounded-lg border p-sm" key={row.id}>
            <summary className="flex cursor-pointer items-center gap-sm">
              <span className="w-16 shrink-0">
                <LayoutSample
                  layout={row.slots.length === 2 ? "split" : "single"}
                  width={row.leftPercent ?? 50}
                />
              </span>
              <span className="grid min-w-0 flex-1 text-sm font-medium">
                Row {index + 1}
                <span className="truncate text-xs text-muted-foreground">{labels.join(" · ")}</span>
              </span>
              <ChevronDown size={16} />
            </summary>
            <div className="grid gap-sm pt-sm">
              <RowDesign apply={change} assets={assets} page={page} row={row} />
              {row.slots.length === 2 ? (
                <ColumnWidth change={change} page={page} row={row} />
              ) : (
                <Button
                  onClick={() => {
                    setTarget({ rowId: row.id, side: "right" });
                    setPanel("add");
                  }}
                  variant="ghost"
                >
                  <Plus />
                  Add column
                </Button>
              )}
            </div>
          </details>
        );
      })}
      <Button
        onClick={() => {
          setTarget(undefined);
          setPanel("add");
        }}
        variant="ghost"
      >
        <Plus />
        Add row or section
      </Button>
    </div>
  );
  return (
    <BuilderDock
      actions={["add", "catalog", "outline", "page", ...appearanceTools]}
      disabled={busy}
      inspector={{ design: "Theme", settings: "page" }}
      label="Page tools"
      panel={panel}
      select={(next) => {
        if (next !== "catalog") setTarget(undefined);
        setPanel(next);
      }}
      title={pagePanelTitle(panel, page, target)}
    >
      {panel === "catalog" ? (
        <SectionCatalog assets={assets} assetUrl={assetUrl} onAdd={insertSection} />
      ) : panel === "add" || panel === "outline" ? (
        <fieldset data-outline="" disabled={busy}>
          {panel === "add" ? (
            <>
              <div data-insert="">
                {(["text", "services", "faq", "gallery"] as const).map((kind) => {
                  const Icon = sectionIcons[kind];
                  return (
                    <Button
                      disabled={kind === "gallery" && !assets.length}
                      key={kind}
                      onClick={() => add(kind)}
                      variant="outline"
                    >
                      <Icon />
                      Add {kind === "faq" ? "FAQ" : kind}
                    </Button>
                  );
                })}
                <Button onClick={() => setPanel("catalog")} variant="outline">
                  Browse catalog
                </Button>
                {target && (
                  <Button onClick={() => setTarget(undefined)} variant="ghost">
                    Cancel
                  </Button>
                )}
              </div>
              {!assets.length && <small>Add an image in Site Builder to use a gallery.</small>}
              {sectionAssistant && (
                <SectionProposalReview
                  assistant={sectionAssistant}
                  key={JSON.stringify([target, page.document.groups])}
                  onApply={(draft) => insertSection(draft)}
                  revision={revision}
                />
              )}
            </>
          ) : (
            <>
              <Button data-menu-row="" onClick={() => setPanel("page")} variant="outline">
                <FileText />
                <span className="min-w-0 flex-1 truncate text-left">{page.document.title}</span>
                <ChevronRight />
              </Button>
              {page.document.groups.map((row, i) => (
                <div className="grid gap-xs pl-sm" key={row.id}>
                  <div data-menu-row="">
                    {row.slots.length === 2 ? <Columns2 /> : <PanelTop />}
                    <span className="flex-1">Row {i + 1}</span>
                    <MoveButtons
                      count={page.document.groups.length}
                      index={i}
                      label={`row ${i + 1}`}
                      move={(step) =>
                        change({
                          beforeId: page.document.groups[step < 0 ? i - 1 : i + 2]?.id,
                          rowId: row.id,
                          type: "moveRow",
                        })
                      }
                    />
                  </div>
                  {row.slots.map((slot, j) => (
                    <div className="grid gap-xs pl-sm" key={slot.id}>
                      <div data-menu-row="" {...drag.target(row.id, slot)}>
                        <span className="flex-1">
                          {row.slots.length === 1
                            ? "Full width"
                            : j === 0
                              ? "Left column"
                              : "Right column"}
                        </span>
                        <Button
                          aria-label={`Add to row ${i + 1}, column ${j + 1}`}
                          onClick={() => {
                            setTarget({ rowId: row.id, side: "inside", slotId: slot.id });
                            setPanel("add");
                          }}
                          presentation="icon"
                          size="sm"
                          variant="ghost"
                        >
                          <Plus />
                        </Button>
                      </div>
                      {slot.placements.map((p) => {
                        const section = page.sections.find((s) => s.id === p.sectionId);
                        if (!section) return null;
                        const title = sectionName(section);
                        return (
                          <div
                            data-menu-row=""
                            data-placement={p.id}
                            key={p.id}
                            {...drag.target(row.id, slot, p.id)}
                          >
                            <Button
                              aria-label={`Edit ${title}`}
                              data-item-label=""
                              onClick={() => openSection(section)}
                              variant="ghost"
                            >
                              <Layers />
                              <span className="truncate">{title}</span>
                            </Button>
                            {(page.document.groups.length > 1 ||
                              row.slots.length > 1 ||
                              slot.placements.length > 1) && (
                              <MoveSection change={change} drag={drag} page={page} placement={p} />
                            )}
                            <Button
                              aria-label={t.copySection}
                              onClick={() => duplicate(p.id)}
                              presentation="icon"
                              size="sm"
                              title={t.copySection}
                              variant="ghost"
                            >
                              <Copy />
                            </Button>
                            <Button
                              aria-label="Delete section"
                              onClick={() => change((d) => removeSection(d, section.id))}
                              presentation="icon"
                              size="sm"
                              variant="ghost"
                            >
                              <Trash2 />
                            </Button>
                            <Switch
                              aria-label={`Show ${title}`}
                              checked={p.visible}
                              onCheckedChange={(show) =>
                                change((d) => {
                                  const placement = placementFor(d, section.id);
                                  if (placement) placement.visible = show;
                                })
                              }
                            />
                          </div>
                        );
                      })}
                    </div>
                  ))}
                  <details data-row-menu="">
                    <summary>
                      Row options
                      <ChevronDown />
                    </summary>
                    <div className="grid grid-cols-2 gap-xs">
                      {(["above", "below", "left", "right"] as const).map((side) =>
                        row.slots.length === 2 && (side === "left" || side === "right") ? null : (
                          <Button
                            key={side}
                            onClick={() => {
                              setTarget({ rowId: row.id, side });
                              setPanel("add");
                            }}
                            size="sm"
                            variant="ghost"
                          >
                            <Plus />
                            {side}
                          </Button>
                        ),
                      )}
                    </div>
                    {row.slots.length === 2 && (
                      <ColumnWidth change={change} page={page} row={row} />
                    )}
                  </details>
                </div>
              ))}
              <Button
                onClick={() => {
                  setTarget(undefined);
                  setPanel("add");
                }}
                variant="ghost"
              >
                <Plus />
                Add section
              </Button>
            </>
          )}
        </fieldset>
      ) : panel === "page" ? (
        <>
          <Field
            label="Page title"
            value={page.document.title}
            write={(title) =>
              change((d) => {
                d.document.title = title;
              })
            }
          />
          {layout}
        </>
      ) : (
        <StylePicker
          category={panel ?? "Theme"}
          layout={layout}
          scope="page"
          select={setPanel}
          theme={page.document.theme}
          write={changeTheme}
        />
      )}
    </BuilderDock>
  );
}

function DesignActions({
  editing,
  saved,
  saving,
  disabled,
  full,
  toggle,
  persist,
  links,
}: {
  editing: boolean;
  saved: boolean;
  saving: boolean;
  disabled: boolean;
  full: boolean;
  toggle: () => void;
  persist: () => void;
  links: PageBuilderProps["links"];
}) {
  if (editing) return null;
  return (
    <>
      <Button
        aria-label="Toggle tools"
        aria-pressed={!full}
        onClick={toggle}
        presentation="icon"
        title={full ? "Show tools" : "Hide tools"}
        variant="outline"
      >
        <PanelRightClose />
      </Button>
      {saved && !disabled ? (
        <>
          <Button
            aria-label="Open saved preview"
            href={links.preview}
            target="_blank"
            variant="outline"
          >
            <Eye />
            <span>Preview</span>
          </Button>
          <Button href={links.release}>Review &amp; publish</Button>
        </>
      ) : (
        <Button disabled={disabled || saved} onClick={persist}>
          {saving ? "Saving…" : "Save design"}
        </Button>
      )}
    </>
  );
}
