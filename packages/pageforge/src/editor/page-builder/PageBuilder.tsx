"use client";

import styles from "./design-builder.module.css";

import { useLayoutEffect, useRef, useState } from "react";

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
import { Button } from "@mystudio/ui/button";
import {
  ArrowLeft,
  Eye,
  Lock,
  PanelRightClose,
  PanelsTopLeft,
  Redo2,
  Undo2,
} from "@mystudio/ui/icons";
import { PreviewToolbar } from "@mystudio/ui/preview-toolbar";

import type { PageLayoutAssistant } from "../../document/pages/assistant-contract";
import { pageEditor as model } from "../../document/pages/editor";
import {
  type GroupEdit,
  insertionSides,
  sectionLocation,
  type InsertTarget as Target,
} from "../../document/pages/group-edits";
import type { DraftHistory } from "../../document/sections/history";
import type { CanvasTools } from "../../renderer/canvas-layout";
import { PageDocument } from "../../renderer/PageDocument";
import { type BlockTarget, SectionBuilder, type SectionPanel } from "../section-builder";
import type { SectionAssistant } from "../section-builder/SectionProposalReview";
import { ThemeParents } from "../shared/DesignFields";
import { PreviewViewport } from "../shared/PreviewViewport";
import { usePreviewControls } from "../shared/usePreviewControls";
import { CanvasActions, ResizeHandle } from "./CanvasControls";
import { PageLayoutReview } from "./PageLayoutReview";
import { PagePanels, type Panel, type Update } from "./PagePanels";
import type { Presets } from "./PrivatePresets";
import { RecoveryReview, SaveConflict, type SavedDesign } from "./SaveConflict";
import { useDraftGuard } from "./useDraftGuard";
import { usePageRecovery } from "./usePageRecovery";

type Page = PageForgePageDraft;
type Section = Page["sections"][number];
type Edit = { section: Section; theme?: PageForgeSectionTheme; blockId?: string };
export type PageBuilderProps = {
  /** Supplied only by an authorized editor host. */
  recoveryOwner?: string;
  presets?: Presets;
  pageAssistant?: PageLayoutAssistant;
  sectionAssistant?: SectionAssistant;
  initial: PageForgeDraft;
  snapshot: { page: Page; base: number | null; revision: number } | null;
  links: { audience?: string; site: string; original: string; preview: string; release: string };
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
function hasPageChanges(page: Page, initial: Page, saved: Page | undefined, revision: number) {
  return saved ? saved !== page : revision > 0 || page !== initial;
}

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

export function PageBuilder(props: PageBuilderProps) {
  return (
    <PageSession
      key={JSON.stringify([props.recoveryOwner, props.links.site, props.pageId])}
      {...props}
    />
  );
}

function PageSession({
  presets,
  recoveryOwner,
  sectionAssistant,
  pageAssistant,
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
    trigger?.scrollIntoView?.({ block: "nearest", inline: "nearest" });
  }, [editing]);
  const [selectedItem, setSelectedItem] = useState<string>();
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
  const { toolbar, theme } = usePreviewControls(settings.theme);

  const [live, setLive] = useState<Page>();
  const [message, setMessage] = useState("");
  const [saving, setSaving] = useState(false);
  const [target, setTarget] = useState<Target>();
  const page = history.present;
  const [confirmed, setConfirmed] = useState(false);
  const [beforeAdd, setBeforeAdd] = useState<typeof history>();
  const stale = isStale(snapshot, initial.revision, confirmed);
  const sectionChanged = hasSectionEdits(selection, originalEdit);
  const [initialPage] = useState(page);
  // An untouched first design has no saved snapshot. A conflict can also clear it.
  const pageChanged = hasPageChanges(page, initialPage, saved, revision);
  const dirty = sectionChanged || pageChanged;
  const ready = useDraftGuard(dirty);
  const recovery = usePageRecovery({
    base: initial.revision,
    beforeAdd: beforeAdd?.present,
    blockId: selectedBlock,
    dirty,
    owner: recoveryOwner,
    page,
    pageId,
    pending: live,
    revision,
    sectionChanged,
    sectionId: editing?.id,
    site: links.site,
  });
  const busy = !ready || saving || !!recovery.candidate;
  const pageLocked = busy || !!editing;

  function selectPanel(next: Panel, position?: Target) {
    // Browsing the catalog preserves the insertion point chosen on the canvas.
    if (next !== "catalog") setTarget(position);
    setPanel(next);
  }

  function selectSection(key: string) {
    if (editing?.id === key) {
      setSectionPanel("content");
      return;
    }
    if (editing && !finishSection(true)) return;
    openSection(page.sections.find((section) => section.id === key));
  }
  function openSection(section: Section | undefined, source = page) {
    selectPanel(null);
    openBlock();
    setMessage("");
    const original = section && {
      section,
      theme: placementFor(source, section.id)?.presentation.theme,
    };
    setSelectedItem(section?.id);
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
    const row = sectionLocation(page, editing.id)?.group;
    if (!row) return;
    const origin = finishSection(true);
    if (origin) insertSection(section, { rowId: row.id, side: "below" }, origin);
  }
  function add(kind: Parameters<typeof model.createStarterSection>[1]) {
    if (insertSection(model.createStarterSection(assets, kind)) && kind === "blank")
      setSectionPanel("add");
  }
  function insertSection(section: PageForgeSectionDraft, position = target, origin = history) {
    return addAndEdit({ section, target: position, type: "insertSection" }, origin);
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
    return !!added;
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
    return {
      row: (row) => {
        const resize = (field: "minHeight" | "leftPercent", size: number) =>
          change({ changes: { [field]: size }, rowId: row.id, type: "layout" });
        return (
          <>
            <ResizeHandle
              commit={(size) => resize("minHeight", size)}
              label="Resize row height"
              select={() => setSelectedItem(row.id)}
              value={typeof row.minHeight === "number" ? row.minHeight : undefined}
            />
            {row.slots.length === 2 && (
              <ResizeHandle
                columns
                commit={(size) => resize("leftPercent", size)}
                label="Resize page columns"
                select={() => setSelectedItem(row.id)}
                value={row.leftPercent}
              />
            )}
          </>
        );
      },
      section: (key) => {
        const row = sectionLocation(page, key)?.group;
        if (!row) return null;
        return (
          <CanvasActions
            hide={() =>
              change((d) => {
                const placement = placementFor(d, key);
                if (placement) placement.visible = false;
              })
            }
            insert={(side) => selectPanel("add", { rowId: row.id, side })}
            kind="section"
            remove={() => change((d) => removeSection(d, key))}
            sides={insertionSides(row)}
          />
        );
      },
      selected: selectedItem,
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
  function resolveRecovery(choice: "load" | "keep" | "dismiss") {
    const copy = recovery.candidate;
    if (!copy) return;
    if (choice === "dismiss") {
      recovery.setReview(false);
      return;
    }
    recovery.resolve();
    if (choice === "load") return;

    // Preserve the saved reference when only the open section changed. Cancel
    // returns to that page (or the page before a provisional insertion).
    const clean = saved ?? initialPage;
    const restore = (draft: Page) =>
      JSON.stringify(draft) === JSON.stringify(clean) ? clean : draft;
    const restored = restore(copy.page);
    setHistory(createHistory(restored));
    if (copy.beforeAdd) setBeforeAdd(createHistory(restore(copy.beforeAdd)));
    const section = restored.sections.find((item) => item.id === copy.sectionId);
    if (!section) return;
    openSection(section, restored);
    openBlock(copy.blockId);
    const pending = copy.pending;
    const unfinished = pending?.sections.find((item) => item.id === copy.sectionId);
    if (pending && unfinished) {
      setLive(pending);
      setSession(
        createHistory({
          blockId: copy.blockId,
          section: unfinished,
          theme: placementFor(pending, unfinished.id)?.presentation.theme,
        }),
      );
    }
  }

  function resolveConflict(choice: "load" | "keep" | "dismiss") {
    setConflict(undefined);
    if (!conflict || choice === "dismiss") return;
    setSaved(conflict.page);
    setRevision(conflict.revision);
    if (choice === "load") {
      setHistory(recordChange(history, conflict.page));
      selectPanel(null);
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
      <RecoveryReview recovery={recovery} resolve={resolveRecovery} saved={{ page, revision }} />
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
        {pageAssistant && (
          <PageLayoutReview
            apply={(next) =>
              !!change((draft) => {
                draft.document = next.document;
                draft.sections = next.sections;
              })
            }
            assets={assets}
            assetUrl={assetUrl}
            assistant={pageAssistant}
            blocked={!!conflict}
            collections={collections}
            dirty={dirty}
            disabled={pageLocked}
            editing={!!editing}
            navigationLabels={navigationLabels}
            page={page}
            pageId={pageId}
            revision={revision}
            saved={!!saved}
            settings={settings}
            stale={!!stale}
          />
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
      <div className={styles.workspace} data-full={full} inert={!!recovery.candidate}>
        <ThemeParents.Provider
          value={{
            blockId: selectedBlock,
            page,
            section: editing,
            site: {
              ...settings.appearance,
              mode: settings.theme,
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
              presets={presets}
              revision={revision}
              sectionAssistant={sectionAssistant}
              selected={selectedItem}
              selectItem={setSelectedItem}
              selectPanel={selectPanel}
              target={target}
            />
          )}
        </ThemeParents.Provider>
        <section aria-label="Page canvas" className={styles.canvas} ref={canvas} tabIndex={-1}>
          <div data-frame="">
            <div data-panel-title="">
              <PanelsTopLeft size={16} /> {page.document.title} <small>Private draft</small>
            </div>
            <PreviewToolbar {...toolbar} />
          </div>
          <PreviewViewport
            device={toolbar.device}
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
            zoom={toolbar.zoom}
          >
            <PageDocument
              assets={assets.map((a) => a.id)}
              assetUrl={assetUrl}
              collections={collections}
              content={live ?? page}
              device={toolbar.device}
              editingId={editing?.id}
              editSection={!busy && !full ? selectSection : undefined}
              embedded
              hrefForPage={() => undefined}
              navigationLabels={navigationLabels}
              ownerPreview
              pageId={pageId}
              settings={{ ...settings, theme }}
              tools={canvasTools()}
            />
          </PreviewViewport>
        </section>
      </div>
    </main>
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
  const accessLabel = useMessages().pages.audience.access;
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
          {links.audience && (
            <Button
              aria-label={accessLabel}
              href={links.audience}
              title={accessLabel}
              variant="outline"
            >
              <Lock />
              <span>{accessLabel}</span>
            </Button>
          )}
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
