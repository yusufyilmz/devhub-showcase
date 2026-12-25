import styles from "./playground.module.css";

import { type ReactNode, useLayoutEffect, useRef, useState } from "react";

import {
  addLayoutCell,
  applySectionCommands,
  createHistory,
  defaultSectionSizeRules,
  layoutSizes,
  recordChange,
  redo,
  type SectionSize,
  sectionFits,
  sectionMinimumSize,
  splitLayoutCell,
  undo,
} from "@internal/pageforge/sections";
import {
  type PageForgeLayoutAxis,
  type PageForgeLayoutCell,
  type PageForgeSectionLayout,
  pageForgeLayoutLimits,
} from "@internal/types/page";
import { Button } from "@mystudio/ui/button";
import {
  Columns2,
  Eye,
  GripVertical,
  LayoutPanelTop,
  Move,
  Pencil,
  Redo2,
  RotateCcw,
  Rows2,
  Trash2,
  Undo2,
} from "@mystudio/ui/icons";
import { Input } from "@mystudio/ui/input";
import { ThemeScopeProvider } from "@mystudio/ui/theme/providers";

import { previewTheme, readAppearance } from "./appearance";
import { CanvasActions, edges } from "./CanvasActions";
import { Divider, type ResizeContext } from "./Divider";
import { DeviceBar, EditorSettings, Outline } from "./Editor";
import { FloatingTools, ToolPanel, usePanels } from "./FloatingTools";
import {
  allocate,
  editHeading,
  initialSheet,
  options,
  place,
  removeCell,
  type Sheet,
  type Slot,
  slots,
  toggleVisibility,
  visibleCells,
} from "./fixtures";
import { PhotoContext } from "./ImageEditor";
import type { Picking } from "./InlineText";
import { InsertTray } from "./InsertTray";
import { replaceDraft } from "./inserts";
import type { Autosave } from "./LocalStudy";
import type { SectionSnapshot } from "./local-draft";
import type { TextGesture } from "./parts";
import { SectionGrid } from "./SectionGrid";
import { SectionPreview } from "./SectionPreview";
import { type SectionDrag, useSectionDrag } from "./useSectionDrag";

export type SectionSession = {
  initial: Sheet;
  placement: string;
  part?: string;
  title: string;
  phone: boolean;
  render: (section: Sheet["sections"][string], picking?: Picking) => ReactNode;
  finish: (sheet?: Sheet) => void;
};

type CanvasProps = ResizeContext & {
  actions?: ReactNode;
  showHidden?: (id: string) => void;
  session?: SectionSession;
  picking?: (cell: PageForgeLayoutCell) => Picking | undefined;
  drag: SectionDrag;
  sections: Sheet["sections"];
  appearances?: Sheet["appearances"];
  selected: string;
  select: (id: string) => void;
  editing: boolean;
};

function CanvasCell({ cell, context }: { cell: PageForgeLayoutCell; context: CanvasProps }) {
  const { editing, sections, selected, select } = context;
  const section = cell.placementId ? sections[cell.placementId] : undefined;
  const picking = context.picking?.(cell);
  const theme =
    section && cell.placementId
      ? readAppearance(section, context.appearances?.[cell.placementId])
      : undefined;
  const content = useRef<HTMLDivElement>(null);
  const count = section?.document.content.length ?? 0;
  const previous = useRef({ count, id: section?.id });
  useLayoutEffect(() => {
    const node = content.current?.parentElement;
    if (node && editing) {
      if (previous.current.id !== section?.id) node.scrollTop = 0;
      else if (count > previous.current.count) node.scrollTop = node.scrollHeight;
    }
    previous.current = { count, id: section?.id };
  }, [count, editing, section?.id]);
  return (
    <div className={styles.frame} data-selected={editing && cell.id === selected}>
      <ThemeScopeProvider {...previewTheme(theme)} className={styles.scroll}>
        <div className={styles.content} ref={content}>
          {section && (
            <div className={styles.sample} data-picking={!!picking} inert={editing && !picking}>
              {context.session ? (
                context.session.render(section, picking)
              ) : (
                <SectionPreview key={section.id} picking={picking} section={section} />
              )}
            </div>
          )}
          {editing && (
            <button
              aria-label={section ? `Edit ${section.document.name}` : "Add section"}
              aria-pressed={selected === cell.id}
              className={styles.select}
              {...context.drag.cellProps(cell, () => select(cell.id))}
              type="button"
            >
              {!section && !context.drag.active && <span>+ Add section</span>}
            </button>
          )}
        </div>
      </ThemeScopeProvider>
      {editing && cell.id === selected && context.actions}
    </div>
  );
}

function formatSize(size: SectionSize) {
  const rows = Number(size.rows.toFixed(2));
  return `${rows} ${rows === 1 ? "row" : "rows"} · ${Number(size.width.toFixed(1))}%`;
}

export type InspectorProps = {
  drag: SectionDrag;
  sheet: Sheet;
  slot: Slot;
  space: SectionSize;
  update: (sheet: Sheet, selection?: string, gesture?: TextGesture) => void;
};

function cellCommands({ sheet, slot, space, update }: InspectorProps) {
  const { cell } = slot;
  const section = cell.placementId ? sheet.sections[cell.placementId] : undefined;
  const minimum = section ? sectionMinimumSize(section) : defaultSectionSizeRules.section;
  const canDivide = (axis: PageForgeLayoutAxis) => {
    const dimension = axis === "rows" ? "rows" : "width";
    return (
      slots(sheet.layout.rows).length < pageForgeLayoutLimits.slots &&
      (axis === slot.axis || slot.depth < pageForgeLayoutLimits.depth) &&
      sectionFits({ ...space, [dimension]: space[dimension] / 2 }, minimum)
    );
  };
  function add(axis: PageForgeLayoutAxis, position: "before" | "after" = "after") {
    const id = allocate();
    const layout =
      axis === slot.axis
        ? addLayoutCell(sheet.layout, cell.id, axis, id, position)
        : splitLayoutCell(sheet.layout, cell.id, axis, [allocate(), id], position);
    update({ ...sheet, layout }, id);
  }
  function remove() {
    const next = removeCell(sheet, cell.id);
    const index = slots(sheet.layout.rows).findIndex((s) => s.cell.id === cell.id);
    update(next, slots(next.layout.rows)[Math.max(0, index - 1)].cell.id);
  }

  return { add, canDivide, minimum, remove, section };
}

function SelectionActions({
  controls,
  panel,
}: {
  controls: InspectorProps;
  panel: ReturnType<typeof usePanels>;
}) {
  const { sheet, slot, update } = controls;
  const { add, canDivide, remove, section } = cellCommands(controls);
  return (
    <CanvasActions
      add={(edge) => {
        const { axis, position } = edges[edge];
        add(axis, position);
        panel.show("insert");
      }}
      columns={canDivide("columns")}
      hide={
        section
          ? () => {
              update(toggleVisibility(sheet, slot.cell.id));
              panel.close();
            }
          : undefined
      }
      remove={
        slot.siblings.length > 1
          ? () => {
              remove();
              panel.close();
            }
          : undefined
      }
      rows={canDivide("rows")}
    />
  );
}

function CellActions(props: InspectorProps & { outlined?: boolean }) {
  const { drag, slot, space, outlined } = props;
  const { cell } = slot;
  const { add, canDivide, minimum, remove, section } = cellCommands(props);
  return (
    <div className="grid gap-sm">
      <div className="flex items-center justify-between gap-xs">
        <h2 className="mr-auto text-sm font-semibold">{slot.path}</h2>
        {section && (
          <Button
            aria-label="Move section"
            onClick={() => {
              drag.move(cell.id);
              window.scrollTo({ top: 0 });
            }}
            presentation="icon"
            title="Move or swap section"
            variant="ghost"
          >
            <Move aria-hidden="true" />
          </Button>
        )}
        {!outlined && (
          <Button
            aria-label="Delete cell"
            disabled={slot.siblings.length === 1}
            onClick={remove}
            presentation="icon"
            title="Delete cell"
            variant="ghost"
          >
            <Trash2 aria-hidden="true" />
          </Button>
        )}
      </div>
      <p className="text-sm text-muted-foreground tabular-nums">{formatSize(space)} wide</p>
      <div className="grid grid-cols-2 gap-sm">
        <Button
          disabled={!canDivide("rows")}
          onClick={() => add("rows")}
          size="sm"
          variant="outline"
        >
          <Rows2 aria-hidden="true" />
          Add row
        </Button>
        <Button
          disabled={!canDivide("columns")}
          onClick={() => add("columns")}
          size="sm"
          variant="outline"
        >
          <Columns2 aria-hidden="true" />
          Add column
        </Button>
      </div>
      {(!canDivide("rows") || !canDivide("columns")) && (
        <p className="text-xs text-muted-foreground">
          Each half needs room for at least {formatSize(minimum)}.
        </p>
      )}
    </div>
  );
}

function HeadingForm({ sheet, slot, update }: InspectorProps) {
  const { cell } = slot;
  const section = cell.placementId ? sheet.sections[cell.placementId] : undefined;
  if (!section) return null;
  return (
    <form
      className="grid gap-sm"
      key={JSON.stringify([section.id, section.document.header])}
      onSubmit={(event) => {
        event.preventDefault();
        const form = new FormData(event.currentTarget);
        const title = String(form.get("title")).trim();
        const description = String(form.get("description")).trim();
        if (!title || !cell.placementId) return;
        const next = editHeading(section, title, description);
        update({ ...sheet, sections: { ...sheet.sections, [cell.placementId]: next } });
      }}
    >
      <h3 className="text-sm font-semibold">{section.document.name}</h3>
      <label className="grid gap-xs text-xs">
        Heading
        <Input
          defaultValue={section.document.header?.title}
          maxLength={120}
          name="title"
          pattern={".*\\S.*"}
          required
        />
      </label>
      <label className="grid gap-xs text-xs">
        Description
        <Input
          defaultValue={section.document.header?.description}
          maxLength={3000}
          name="description"
          rows={2}
          textarea
        />
      </label>
      <div className="flex flex-wrap justify-between gap-sm">
        <Button onClick={() => update(place(sheet, cell))} size="sm" type="button" variant="ghost">
          Clear section
        </Button>
        <Button size="sm" type="submit">
          Apply
        </Button>
      </div>
    </form>
  );
}

function Inspector(props: InspectorProps) {
  const {
    sheet,
    slot: { cell },
    space,
    update,
    drag,
  } = props;
  const section = cell.placementId ? sheet.sections[cell.placementId] : undefined;
  return (
    <aside aria-label="Selected cell" className={styles.inspector}>
      <CellActions {...props} />
      <div className="grid gap-sm">
        <h3 className="text-sm font-semibold">
          {section ? "Replace section" : "Choose a section"}
        </h3>
        <div className="grid grid-cols-2 gap-sm">
          {options.map((option) => {
            const fits = sectionFits(space, option.minimum);
            return (
              <div
                key={option.label}
                {...drag.draggable({ insert: { ...option, kind: "Sections" } })}
                className={styles.choice}
              >
                <button
                  className={styles.option}
                  disabled={!fits}
                  onClick={() => update(place(sheet, cell, option.section))}
                  type="button"
                >
                  <strong>
                    {option.label}
                    <GripVertical aria-hidden="true" className="size-4 text-muted-foreground" />
                  </strong>
                  <span>
                    {!fits && "Needs "}
                    {formatSize(option.minimum)}
                  </span>
                </button>
              </div>
            );
          })}
        </div>
        <p className="text-xs text-muted-foreground">
          Drag a section onto the page or click to use it here. Sizes show the minimum space needed.
        </p>
      </div>

      <HeadingForm {...props} />
    </aside>
  );
}

function LayoutLegend({ drag, layout }: { drag: SectionDrag; layout: PageForgeSectionLayout }) {
  return (
    <div className={styles.legend}>
      <span role="status">
        {drag.active ? "Choose a highlighted cell" : "Click to edit · Drag borders to resize"}
      </span>
      <span className="tabular-nums">
        {layout.rows.map((row) => Number(row.weight.toFixed(2))).join(" / ")}
      </span>
    </div>
  );
}

function activeSlotChanged(previous: Sheet, next: Sheet, slot: Slot, selection: string) {
  return (
    selection !== slot.cell.id ||
    (previous.layout !== next.layout && previous.sections !== next.sections)
  );
}

function EditorTop({
  session,
  sheet,
  canUndo,
  canRedo,
  drag,
  editing,
  panel,
  step,
  resetPart,
  togglePreview,
  reset,
}: {
  session?: SectionSession;
  sheet: Sheet;
  canUndo: boolean;
  canRedo: boolean;
  drag: SectionDrag;
  editing: boolean;
  panel: ReturnType<typeof usePanels>;
  step: (direction: "undo" | "redo") => void;
  resetPart: () => void;
  togglePreview: () => void;
  reset: () => void;
}) {
  const empty = !Object.keys(sheet.sections).length;
  const heading = useRef<HTMLHeadingElement>(null);
  const connected = !!session;
  useLayoutEffect(() => {
    if (connected) heading.current?.focus({ preventScroll: true });
  }, [connected]);
  return (
    <header className={styles.top} data-connected={!!session}>
      <div className="flex min-w-0 items-center gap-sm">
        <LayoutPanelTop aria-hidden="true" className="shrink-0 text-primary" />
        <h1
          className="truncate text-base font-semibold outline-none"
          ref={heading}
          tabIndex={session ? -1 : undefined}
        >
          {session ? (
            <>
              Section Builder <span className="text-muted-foreground"> / {session.title}</span>
            </>
          ) : (
            "PageForge"
          )}
        </h1>
      </div>
      <div className={`flex items-center gap-xs ${styles.editorActions}`}>
        {drag.active && (
          <Button onClick={drag.cancel} size="sm" variant="outline">
            {session ? "Cancel move" : "Cancel"}
          </Button>
        )}
        {editing && (
          <>
            <Button
              aria-label="Undo"
              disabled={!canUndo}
              onClick={() => step("undo")}
              presentation="icon"
              title="Undo"
              variant="ghost"
            >
              <Undo2 />
            </Button>
            <Button
              aria-label="Redo"
              disabled={!canRedo}
              onClick={() => step("redo")}
              presentation="icon"
              title="Redo"
              variant="ghost"
            >
              <Redo2 />
            </Button>
            <Button
              aria-label="Reset layout"
              className={styles.reset}
              onClick={reset}
              presentation="icon"
              title="Reset layout"
              variant="ghost"
            >
              <RotateCcw />
            </Button>
          </>
        )}
        <Button
          aria-label={editing ? "Preview" : "Edit layout"}
          onClick={() => {
            drag.cancel();
            panel.reset();
            resetPart();
            togglePreview();
            window.scrollTo({ top: 0 });
          }}
          size="sm"
          title={editing ? "Preview" : "Edit layout"}
          variant={session ? "outline" : "primary"}
        >
          {editing ? <Eye /> : <Pencil />}
          <span className={session ? styles.previewLabel : undefined}>
            {editing ? "Preview" : "Edit layout"}
          </span>
        </Button>
        {session && !drag.active && (
          <>
            <Button onClick={() => session.finish()} size="sm" variant="ghost">
              Cancel
            </Button>
            <Button
              disabled={empty}
              onClick={() => session.finish(sheet)}
              size="sm"
              title="Apply changes and return to page"
            >
              Done
            </Button>
          </>
        )}
      </div>
    </header>
  );
}

function SectionPaper({
  sheet,
  layout,
  phone,
  simple,
  context,
  dividers,
}: {
  sheet: Sheet;
  layout: PageForgeSectionLayout;
  phone: boolean;
  simple: boolean;
  context: CanvasProps;
  dividers: boolean;
}) {
  const { editing } = context;
  return (
    <ThemeScopeProvider
      {...previewTheme(sheet.theme)}
      className={styles.paper}
      data-phone={editing && phone}
      data-single={!!context.session && slots(layout.rows).length === 1}
    >
      <PhotoContext.Provider value={sheet.photos}>
        <SectionGrid
          axis="rows"
          cells={editing ? layout.rows : visibleCells(layout.rows, sheet.hidden ?? [])}
          flow={!editing || (simple && phone)}
          hidden={editing ? sheet.hidden : undefined}
          renderCell={(cell) => <CanvasCell cell={cell} context={context} />}
          renderDivider={
            dividers
              ? (axis, before, after, index) => (
                  <Divider {...context} after={after} axis={axis} before={before} index={index} />
                )
              : undefined
          }
          showHidden={context.showHidden}
        />
      </PhotoContext.Provider>
    </ThemeScopeProvider>
  );
}

function initialSelection(sheet: Sheet, blank: boolean, session?: SectionSession) {
  const cells = slots(sheet.layout.rows);
  if (!session) return cells[blank ? 0 : 1].cell.id;
  return (cells.find(({ cell }) => cell.placementId === session.placement) ?? cells[0]).cell.id;
}

type SectionPlaygroundProps = {
  session?: SectionSession;
  local?: Autosave<SectionSnapshot>;
  blank?: boolean;
  editor?: boolean;
  simple?: boolean;
};

function useSectionState({ session, local, blank = false, simple }: SectionPlaygroundProps) {
  const saved = local?.initial;
  const [phone, setPhone] = useState(
    () =>
      saved?.phone ??
      (!!session?.phone || (!!simple && window.matchMedia("(max-width: 760px)").matches)),
  );
  const [active, setActive] = useState(saved?.active ?? session?.part);
  const [history, setHistory] = useState(() =>
    createHistory(saved?.sheet ?? session?.initial ?? initialSheet(blank)),
  );
  const sheet = history.present;
  const [selected, setSelected] = useState(
    () => saved?.selected ?? initialSelection(sheet, blank, session),
  );
  const save = local?.save;
  const changed = !!session && sheet !== session.initial;
  useLayoutEffect(() => {
    save?.({ active, changed, phone, selected, sheet });
  }, [active, changed, phone, save, selected, sheet]);
  return { active, history, phone, selected, setActive, setHistory, setPhone, setSelected, sheet };
}

function useCanvasSelection(
  panel: ReturnType<typeof usePanels>,
  dragging: boolean,
  active?: string,
) {
  const [selected, setSelected] = useState(false);
  const visible =
    panel.enabled &&
    !dragging &&
    panel.open !== "outline" &&
    (panel.open === "theme" || (selected && !active));
  function dismissOutside(event: Parameters<typeof panel.dismissOutside>[0]) {
    const target = event.target;
    // Closing Design during capture would unmount its actions before their clicks run.
    if (target instanceof Element && target.closest("[data-selection-actions]")) return;
    panel.dismissOutside(event);
    if (
      target instanceof Element &&
      event.currentTarget.contains(target) &&
      !target.closest("hr") &&
      !panel.drawer.current?.contains(target) &&
      !panel.dock.current?.contains(target)
    )
      setSelected(false);
  }
  function dismiss() {
    if (panel.open) panel.close();
    else setSelected(false);
  }
  return {
    dismiss,
    dismissOutside,
    dividers: panel.showDividers || visible,
    highlight: (id: string) => (visible ? id : panel.selection(id)),
    hint: visible ? "Drag borders to resize · Use + to add a row or column" : panel.hint,
    setSelected,
    visible,
  };
}

export function SectionPlayground(props: SectionPlaygroundProps) {
  const { blank = false, editor = false, simple = false, session } = props;
  const { phone, setPhone, active, setActive, history, setHistory, selected, setSelected, sheet } =
    useSectionState(props);
  const [draft, setDraft] = useState<PageForgeSectionLayout | null>(null);
  const [editing, setEditing] = useState(true);
  const panel = usePanels(simple, editing, editor, phone, session?.part ? "settings" : undefined);
  const all = slots(sheet.layout.rows);
  const slot = all.find((s) => s.cell.id === selected) ?? all[0];
  const layout = draft ?? sheet.layout;
  const space = layoutSizes(layout).get(slot.cell.id);
  const minimums = new Map(
    Object.entries(sheet.sections).map(([id, section]) => [id, sectionMinimumSize(section)]),
  );
  // When undo removes a split, keep the inspector on its original cell.
  function selectionIn(next: Sheet) {
    if (sheet.layout === next.layout) return slot.cell.id;
    const leaves = slots(next.layout.rows);
    const related = leaves.find(
      ({ cell, ancestors }) =>
        cell.id === slot.cell.id ||
        slot.ancestors.includes(cell.id) ||
        ancestors.includes(slot.cell.id),
    );
    const neighbor = Math.max(0, Math.min(leaves.length - 1, all.indexOf(slot) - 1));
    return (related ?? leaves[neighbor]).cell.id;
  }
  function update(next: Sheet, selection = selectionIn(next), gesture?: TextGesture) {
    drag.cancel();
    setDraft(null);
    setHistory(recordChange(history, next, gesture));
    if (activeSlotChanged(sheet, next, slot, selection)) setActive(undefined);
    setSelected(selection);
  }
  function step(direction: "undo" | "redo") {
    drag.cancel();
    setDraft(null);
    const next = direction === "undo" ? undo(history) : redo(history);
    setSelected(selectionIn(next.present));
    setHistory(next);
  }
  const drag = useSectionDrag(sheet, minimums, update);
  const selection = useCanvasSelection(panel, drag.active, active);
  function selectCell(id: string, part?: string) {
    setSelected(id);
    setActive(part);
    if (!simple && window.matchMedia("(max-width: 760px)").matches)
      document.getElementById("pageforge-tools")?.scrollIntoView({ block: "start" });
  }
  function select(id: string, part?: string) {
    selectCell(id, part);
    selection.setSelected(!part);
    if (!simple) return;
    const placement = all.find((s) => s.cell.id === id)?.cell.placementId;
    panel.show(placement ? "settings" : "insert");
  }
  function picking(cell: PageForgeLayoutCell): Picking | undefined {
    const placement = cell.placementId;
    if (!placement) return;
    return {
      active:
        cell.id === slot.cell.id && (!simple || panel.open === "settings") ? active : undefined,
      choose: (part) => select(cell.id, part),
      edit: (command, image) => {
        const draft = applySectionCommands(sheet.sections[placement], [command]);
        if (draft === sheet.sections[placement] && !image) return;
        const next = replaceDraft(sheet, placement, draft);
        if (image) next.photos = { ...sheet.photos, [image.id]: image.photo };
        update(next, cell.id);
      },
    };
  }
  const controls = space ? { drag, sheet, slot, space, update } : null;
  const showActions = selection.visible;
  const context: CanvasProps = {
    ...sheet,
    actions: showActions && controls && <SelectionActions controls={controls} panel={panel} />,
    commit: (next) => {
      if (next === sheet.layout) setDraft(null);
      else update({ ...sheet, layout: next });
    },
    drag,
    editing,
    minimums,
    picking: editor && editing && !drag.active ? picking : undefined,
    preview: setDraft,
    select,
    selected: selection.highlight(slot.cell.id),
    session,
    showHidden: panel.enabled ? (id) => update(toggleVisibility(sheet, id)) : undefined,
  };
  return (
    <main
      className={styles.builder}
      data-connected={!!session}
      data-dock={panel.dockPosition}
      data-dragging={drag.active}
      data-editing={editing}
      data-editor={editor}
      data-simple={simple}
      onClickCapture={selection.dismissOutside}
      onContextMenuCapture={panel.dismissOutside}
      onKeyDown={(event) => {
        if (
          event.key !== "Escape" ||
          event.defaultPrevented ||
          !event.currentTarget.contains(event.target as Node)
        )
          return;
        if (drag.active) drag.cancel();
        else selection.dismiss();
      }}
      onPointerDownCapture={panel.rememberPress}
    >
      <EditorTop
        canRedo={!!history.future.length}
        canUndo={!!history.past.length}
        drag={drag}
        editing={editing}
        panel={panel}
        reset={() => {
          const next = session?.initial ?? initialSheet(blank);
          update(next, initialSelection(next, blank, session));
        }}
        resetPart={() => setActive(undefined)}
        session={session}
        sheet={sheet}
        step={step}
        togglePreview={() => setEditing(!editing)}
      />
      {session && !Object.keys(sheet.sections).length && (
        <p className="p-sm text-center text-sm" role="status">
          Add content or undo the removal before returning to the page.
        </p>
      )}
      <div className={styles.workspace}>
        <FloatingTools combined panel={panel} />
        {panel.left && controls && (
          <ToolPanel panel={panel} side="right">
            {panel.outline ? (
              <div className={styles.outline}>
                <Outline
                  {...controls}
                  select={selectCell}
                  title={session ? "Section layout" : "Page layout"}
                >
                  <CellActions {...controls} outlined />
                </Outline>
              </div>
            ) : (
              <InsertTray {...controls} docked />
            )}
          </ToolPanel>
        )}
        <div className={styles.stage}>
          {editing && editor && (
            <DeviceBar drag={drag} hint={selection.hint} phone={phone} setPhone={setPhone} />
          )}
          {editing && !editor && <LayoutLegend drag={drag} layout={layout} />}
          <SectionPaper
            context={context}
            dividers={selection.dividers}
            layout={layout}
            phone={phone}
            sheet={sheet}
            simple={simple}
          />
          {!simple && panel.insert && controls && <InsertTray {...controls} />}
        </div>
        {panel.settings && controls && (
          <ToolPanel panel={panel} side="right">
            <div className={styles.tools} id="pageforge-tools">
              {editor ? (
                <EditorSettings
                  {...controls}
                  active={active}
                  choose={setActive}
                  docked={simple}
                  key={slot.cell.placementId ?? slot.cell.id}
                  minimums={minimums}
                  sectionOnly={!!session}
                  themeOnly={panel.current === "theme"}
                />
              ) : (
                <Inspector {...controls} key={slot.cell.id} />
              )}
            </div>
          </ToolPanel>
        )}
      </div>
    </main>
  );
}
