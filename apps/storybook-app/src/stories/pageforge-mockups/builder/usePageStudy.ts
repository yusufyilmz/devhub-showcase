import { type DragEvent, useCallback, useLayoutEffect, useRef, useState } from "react";

import {
  applySectionCommands,
  createHistory,
  recordChange,
  redo,
  undo,
} from "@internal/pageforge/sections";
import type { PreviewAppearance } from "@mydevstudio/ui/preview-toolbar";

import type { Sheet } from "./fixtures";
import type { Picking } from "./InlineText";
import type { Autosave } from "./LocalStudy";
import type { PageSnapshot, SectionSnapshot } from "./localDraft";
import {
  addGroup,
  applySectionSheet,
  createPage,
  type Edge,
  type Group,
  type Item,
  insert,
  insertBeside,
  type Kind,
  locate,
  makeItem,
  move,
  type Page,
  revise,
  sectionSheet,
  type Template,
} from "./pageModel";
import type { Edit, TextGesture } from "./parts";

type Drag = { type: "new"; kind: Kind } | { type: "move"; id: string };
function study(name: string, template: Template) {
  const page = createPage(name, template);
  return { history: createHistory(page), selected: page.id };
}

type Session = {
  initial: Sheet;
  placement: string;
  part?: string;
  restored?: SectionSnapshot;
};

function resumeSection(page: Page, item?: Item, restored?: SectionSnapshot): Session | undefined {
  if (!item || !restored) return;
  return {
    initial: restored.changed
      ? { ...sectionSheet(page, item), theme: restored.sheet.theme }
      : restored.sheet,
    placement: item.structure?.primary ?? item.id,
    restored,
  };
}

export function usePageStudy(
  blank: boolean,
  initialPhone: boolean,
  initialSidebars: boolean,
  local?: Autosave<PageSnapshot>,
) {
  const saved = local?.initial;
  const [pages, setPages] = useState(
    () =>
      saved?.pages.map(({ page, selected }) => ({ history: createHistory(page), selected })) ?? [
        study(blank ? "Untitled" : "About", blank ? "blank" : "portfolio"),
      ],
  );
  const [index, setIndex] = useState(saved?.index ?? 0);
  const [pinned, setPinned] = useState(saved?.pinned ?? initialSidebars);
  const current = pages[index];
  const { history } = current;
  const page = history.present;
  const { group, slot, item } = locate(page, current.selected);
  const [part, setPart] = useState<string>();
  const [edge, setEdge] = useState<Edge>();
  const [preview, setPreview] = useState(false);
  const [phone, setPhone] = useState(saved?.phone ?? initialPhone);
  const [appearance, setAppearance] = useState<PreviewAppearance | undefined>(saved?.appearance);
  const [zoom, setZoom] = useState(saved?.zoom ?? "Fit");
  const [drag, setDrag] = useState<Drag>();
  const [target, setTarget] = useState<string>();
  const frame = useRef<HTMLDivElement>(null);
  const returnTo = useRef(saved?.position ? { ...saved.position, id: current.selected } : null);
  const [session, setSession] = useState(() => resumeSection(page, item, saved?.section));
  const save = useCallback(
    (section?: SectionSnapshot) => {
      if (!local) return;
      const canvas = frame.current;
      const position = returnTo.current ?? {
        left: canvas?.scrollLeft ?? 0,
        top: canvas?.scrollTop ?? 0,
      };
      local.save({
        appearance,
        index,
        pages: pages.map(({ history, selected }) => ({ page: history.present, selected })),
        phone,
        pinned,
        position: { left: position.left, top: position.top },
        section,
        zoom,
      });
    },
    [appearance, index, local, pages, phone, pinned, zoom],
  );

  // A connected editor saves the working copy and its unchanged page together.
  useLayoutEffect(() => {
    if (session || !local) return;
    const canvas = frame.current;
    const flush = () => save();
    flush();
    canvas?.addEventListener("scrollend", flush);
    window.addEventListener("pagehide", flush);
    return () => {
      canvas?.removeEventListener("scrollend", flush);
      window.removeEventListener("pagehide", flush);
    };
  }, [local, session, save]);

  function startSection(
    owner: Item,
    placement = owner.structure?.primary ?? owner.id,
    active?: string,
  ) {
    select(owner.id);
    returnTo.current = {
      id: owner.id,
      left: frame.current?.scrollLeft ?? 0,
      top: frame.current?.scrollTop ?? 0,
    };
    setSession({
      initial: {
        ...sectionSheet(page, owner),
        theme: { ...page.theme, mode: appearance ?? page.theme.mode },
      },
      part: active,
      placement,
    });
  }
  function finishSection(result?: Sheet) {
    if (!session || !item) return;
    if (result && result !== session.initial) commit(applySectionSheet(page, item.id, result));
    setSession(undefined);
  }
  function change(next: typeof current) {
    setEdge(undefined);
    if (next.history.present.theme.mode !== page.theme.mode) setAppearance(undefined);
    setPages((list) => list.map((p, i) => (i === index ? next : p)));
  }
  function show(id: string) {
    requestAnimationFrame(() => {
      const canvas = frame.current;
      if (!canvas) return;
      const element = canvas.querySelector<HTMLElement>(`[data-pick="${id}"]`);
      if (!element) canvas.scrollTop = 0;
      else element.scrollIntoView({ block: "nearest", inline: "nearest" });
    });
  }
  function switchPage(i: number) {
    setEdge(undefined);
    setIndex(i);
    setAppearance(undefined);
    setPart(undefined);
    setPreview(false);
    if (frame.current) frame.current.scrollTop = 0;
  }
  function create(title: string, template: Template) {
    setPages([...pages, study(title, template)]);
    switchPage(pages.length);
  }
  function select(id: string, active?: string, side?: Edge) {
    change({ ...current, selected: id });
    setEdge(side);
    setPart(active);
  }
  function commit(next: Page, selected = current.selected, gesture?: TextGesture) {
    if (next === page) return;
    change({ history: recordChange(history, next, gesture), selected });
    if (selected !== current.selected) setPart(undefined);
  }
  function travel(direction: "undo" | "redo") {
    const next = direction === "undo" ? undo(history) : redo(history);
    const selected = locate(next.present, current.selected).group ? current.selected : page.id;
    change({ history: next, selected });
    setPart(undefined);
  }
  const edit: Edit = (command, gesture) => {
    if (item)
      commit(
        revise(page, item.id, {
          section: applySectionCommands(item.section, Array.isArray(command) ? command : [command]),
        }),
        item.id,
        gesture,
      );
  };
  function picking(
    id: string,
    open: (id: string, part?: string) => void,
    child?: string,
  ): Picking | undefined {
    const owner = locate(page, id).item;
    if (!owner || preview) return;
    return {
      active: !child && id === item?.id ? part : undefined,
      choose: (key) => (child ? startSection(owner, child, key) : open(id, key)),
      edit: (command, image) => {
        const source = child ? owner.structure?.sections[child] : owner.section;
        if (!source) return;
        const section = applySectionCommands(source, [command]);
        const changes =
          child && owner.structure
            ? {
                structure: {
                  ...owner.structure,
                  sections: { ...owner.structure.sections, [child]: section },
                },
              }
            : { section };
        const next = revise(page, id, changes);
        if (image) next.photos = { ...page.photos, [image.id]: image.photo };
        commit(next, id);
      },
    };
  }
  function add(group: Group, after?: string) {
    commit(addGroup(page, group, after), group.id);
    show(group.id);
  }
  function place(source: Kind | Item, destination?: string, before?: string, side?: Edge) {
    const entry = typeof source === "string" ? makeItem(source) : makeItem(source.kind, source);
    const next = side
      ? insertBeside(page, current.selected, side, entry)
      : insert(page, entry, destination, before);
    if (next !== page) {
      commit(next, entry.id);
      show(entry.id);
    }
  }
  function stopDrag() {
    setDrag(undefined);
    setTarget(undefined);
  }
  function startDrag(event: DragEvent, source: Drag) {
    event.dataTransfer.effectAllowed = source.type === "new" ? "copy" : "move";
    event.dataTransfer.setData("text/plain", source.type === "new" ? source.kind : source.id);
    setDrag(source);
  }
  function dropZone(destination?: string, before?: string) {
    const name = before ?? destination ?? "end";
    return {
      "data-over": !!drag && target === name,
      onDragOver(event: DragEvent) {
        if (!drag) return;
        event.stopPropagation();
        event.preventDefault();
        event.dataTransfer.dropEffect = drag.type === "new" ? "copy" : "move";
        setTarget(name);
      },
      onDrop(event: DragEvent) {
        if (!drag) return;
        event.preventDefault();
        event.stopPropagation();
        if (drag.type === "new") place(drag.kind, destination, before);
        else if (destination) commit(move(page, drag.id, destination, before), drag.id);
        stopDrag();
      },
    };
  }
  return {
    add,
    appearance: appearance ?? (page.theme.mode === "dark" ? "dark" : "light"),
    commit,
    create,
    drag,
    dropZone,
    edge,
    edit,
    finishSection,
    frame,
    group,
    history,
    index,
    item,
    page,
    pages,
    part,
    phone,
    picking,
    pinned,
    place,
    preview,
    returnTo,
    saveSection: local ? save : undefined,
    select,
    session,
    setAppearance,
    setEdge,
    setPhone,
    setPinned,
    setPreview,
    setZoom,
    show,
    slot,
    startDrag,
    startSection,
    stopDrag,
    switchPage,
    travel,
    zoom,
  };
}
export type Study = ReturnType<typeof usePageStudy>;
