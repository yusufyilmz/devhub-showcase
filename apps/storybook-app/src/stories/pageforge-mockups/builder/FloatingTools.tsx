import styles from "./playground.module.css";

import {
  type MouseEvent,
  type ReactNode,
  useId,
  useLayoutEffect,
  useRef,
  useState,
  useSyncExternalStore,
} from "react";

import { Button } from "@mydevstudio/ui/button";
import {
  ChevronDown,
  Layers,
  Palette,
  PanelLeftClose,
  PanelRightClose,
  Plus,
  SlidersHorizontal,
} from "@mydevstudio/ui/icons";
import { Toolbar } from "@mydevstudio/ui/toolbar";

export const toolGroups = [
  {
    actions: [
      { Icon: Plus, id: "insert", label: "Add" },
      { Icon: Layers, id: "outline", label: "Outline" },
    ],
    label: "Page structure",
    side: "left",
  },
  {
    actions: [
      { Icon: SlidersHorizontal, id: "settings", label: "Section" },
      { Icon: Palette, id: "theme", label: "Design" },
    ],
    label: "Page design",
    side: "right",
  },
] as const;
type Panel = (typeof toolGroups)[number]["actions"][number]["id"];
const sectionTools = [
  {
    actions: [...toolGroups[0].actions, ...toolGroups[1].actions],
    label: "Section tools",
    side: "right",
  },
] as const;

const compactDock = "(max-width: 980px)";
function subscribeToWidth(onChange: () => void) {
  const media = window.matchMedia(compactDock);
  media.addEventListener("change", onChange);
  return () => media.removeEventListener("change", onChange);
}

export function usePanels(
  simple: boolean,
  editing: boolean,
  editor: boolean,
  phone: boolean,
  initial?: Panel,
) {
  const narrow = useSyncExternalStore(
    subscribeToWidth,
    () => window.matchMedia(compactDock).matches,
    () => false,
  );
  // Keep the minimized panel mounted so its tab, selection and scroll position survive.
  const [current, setCurrent] = useState<Panel | undefined>(initial);
  const [minimized, minimize] = useState(false);
  const dock = useRef<HTMLDivElement>(null);
  const drawer = useRef<HTMLDivElement>(null);
  const id = useId();
  const open = minimized ? undefined : current;
  const mounted = (name: Panel) => editing && editor && (!simple || current === name);
  function show(name: Panel) {
    setCurrent(name);
    minimize(false);
  }
  function close() {
    if (!open) return;
    minimize(true);
    dock.current
      ?.querySelector<HTMLButtonElement>('[aria-expanded="true"]')
      ?.focus({ preventScroll: true });
  }
  // Opening a portalled selector on pointerdown can move the following click to the canvas.
  const startedInPanel = useRef(false);
  function rememberPress({ target }: MouseEvent<HTMLElement>) {
    startedInPanel.current = target instanceof Node && !!drawer.current?.contains(target);
  }
  function dismissOutside({ target, currentTarget, detail }: MouseEvent<HTMLElement>) {
    const fromPanel = detail > 0 && startedInPanel.current;
    startedInPanel.current = false;
    // Let portals, tool buttons and the layout handles finish their own interactions.
    if (
      !open ||
      fromPanel ||
      !(target instanceof Element) ||
      !currentTarget.contains(target) ||
      dock.current?.contains(target) ||
      drawer.current?.contains(target) ||
      target.matches("hr")
    )
      return;
    // Leave focus and the click with the new target, which may open a different editor.
    minimize(true);
  }
  return {
    close,
    current,
    dismissOutside,
    dock,
    dockPosition: phone || narrow ? "bottom" : "sides",
    drawer,
    enabled: simple && editing && editor,
    hint: simple && open !== "outline" ? "Click text, images or cards to edit" : undefined,
    id,
    insert: mounted("insert"),
    left: mounted("outline") || (simple && mounted("insert")),
    open,
    outline: mounted("outline"),
    rememberPress,
    reset: () => setCurrent(undefined),
    selection: (cell: string) => (simple && !open ? "" : cell),
    settings: mounted("settings") || mounted("theme") || (editing && !editor),
    show,
    showDividers: editing && (!simple || open === "outline"),
    simple,
  };
}
type Panels = ReturnType<typeof usePanels>;

export function FloatingTools({
  panel,
  settingsLabel,
  combined,
}: {
  panel: Panels;
  settingsLabel?: string;
  combined?: boolean;
}) {
  if (!panel.enabled) return null;
  const groups = combined ? sectionTools : toolGroups;
  return (
    <div className={styles.docks} ref={panel.dock}>
      {groups.map(({ side, label, actions }) => (
        <Toolbar
          aria-label={label}
          className={styles.dock}
          data-side={side}
          key={side}
          layout="stacked"
        >
          {actions.map(({ id, label, Icon }) => {
            const expanded = panel.open === id;
            return (
              <Button
                aria-controls={panel.current === id ? panel.id : undefined}
                aria-expanded={expanded}
                className={styles.tool}
                data-tool={id}
                key={id}
                onClick={() => (expanded ? panel.close() : panel.show(id))}
                variant="ghost"
              >
                <Icon aria-hidden="true" />
                {id === "settings" && settingsLabel ? settingsLabel : label}
              </Button>
            );
          })}
        </Toolbar>
      ))}
    </div>
  );
}

export function ToolPanel({
  panel,
  side,
  children,
}: {
  panel: Panels;
  side: "left" | "right";
  children: ReactNode;
}) {
  const { drawer } = panel;
  useLayoutEffect(() => {
    if (panel.open && panel.dock.current?.contains(document.activeElement)) {
      drawer.current?.querySelector("button")?.focus({ preventScroll: true });
    }
  }, [panel.open, panel.dock, drawer]);
  if (!panel.simple) return children;
  const Icon =
    panel.dockPosition === "bottom"
      ? ChevronDown
      : side === "left"
        ? PanelLeftClose
        : PanelRightClose;
  return (
    <div
      aria-hidden={!panel.open}
      className={styles.drawer}
      data-side={side}
      hidden={!panel.open}
      id={panel.id}
      inert={!panel.open}
      ref={drawer}
    >
      <Button
        aria-label="Close panel"
        className={styles.dismiss}
        onClick={panel.close}
        presentation="icon"
        size="sm"
        title="Minimize panel"
        variant="ghost"
      >
        <Icon aria-hidden="true" />
      </Button>
      <div className={styles.drawerBody} key={panel.current}>
        {children}
      </div>
    </div>
  );
}
