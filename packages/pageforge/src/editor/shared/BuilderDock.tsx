"use client";
import styles from "./builder-dock.module.css";

import { type ReactNode, useEffect, useId, useRef } from "react";

import { Button } from "@mydevstudio/ui/button";
import { DockedDrawer } from "@mydevstudio/ui/drawer";
import {
  ArrowDown,
  ArrowUp,
  Box,
  FileText,
  Globe,
  Images,
  Layers,
  LayoutGrid,
  Library,
  Move,
  Palette,
  Play,
  Plus,
  Settings,
  SlidersHorizontal,
  Sparkles,
  SwatchBook,
  Type,
  X,
} from "@mydevstudio/ui/icons";
import { Toolbar } from "@mydevstudio/ui/toolbar";

const tools = {
  add: [Plus, "Add"],
  Color: [SwatchBook, "Color"],
  catalog: [Library, "Catalog"],
  content: [SlidersHorizontal, "Content"],
  Effects: [Sparkles, "Effects"],
  Font: [Type, "Font"],
  images: [Images, "Images"],
  Layout: [LayoutGrid, "Layout"],
  Motion: [Play, "Motion"],
  more: [Globe, "More"],
  outline: [Layers, "Outline"],
  page: [SlidersHorizontal, "Page"],
  pages: [FileText, "Pages"],
  Spacing: [Move, "Spacing"],
  Surface: [Box, "Surface"],
  settings: [Settings, "Settings"],
  Theme: [Palette, "Theme"],
} as const;

export function BuilderDock<T extends keyof typeof tools>({
  actions,
  label,
  panel,
  select,
  title,
  children,
  footer,
  disabled,
  keepMounted,
  inspector,
}: {
  actions: readonly T[];
  label: string;
  panel: T | null;
  select: (next: T | null) => void;
  title: string;
  children: ReactNode;
  footer?: ReactNode;
  disabled?: boolean;
  keepMounted?: boolean;
  inspector?: { settings: T; design: T };
}) {
  const id = useId();
  const trigger = useRef<HTMLButtonElement>(null);
  const open = panel !== null && actions.includes(panel);
  const root = useRef<HTMLDivElement>(null);
  const body = useRef<HTMLDivElement>(null);
  useEffect(() => {
    if (panel && body.current) body.current.scrollTop = 0;
  }, [panel]);
  return (
    <div className={styles.tools} ref={root}>
      <Toolbar
        aria-label={label}
        data-dock=""
        data-extended={actions.length > 6 || undefined}
        layout="stacked"
      >
        {actions.map((action) => {
          const [Icon, name] = tools[action];
          const active = panel === action;
          return (
            <Button
              aria-controls={active ? id : undefined}
              aria-expanded={active}
              data-tool={action}
              disabled={disabled}
              key={action}
              onClick={() => select(active ? null : action)}
              ref={active ? trigger : undefined}
              variant={active ? "default" : "ghost"}
            >
              <Icon aria-hidden="true" />
              {name}
            </Button>
          );
        })}
      </Toolbar>
      <DockedDrawer
        data-drawer=""
        id={id}
        keepMounted={keepMounted}
        key={keepMounted ? "site" : panel}
        onDismiss={() => select(null)}
        open={open}
        title={title}
        toolbar={root}
        trigger={trigger}
      >
        <div data-panel-title="">
          {inspector && panel !== "add" && panel !== "catalog" && panel !== "outline" ? (
            <div data-inspector-tabs="">
              <Button
                aria-pressed={panel === inspector.settings}
                onClick={() => select(inspector.settings)}
                variant="ghost"
              >
                <SlidersHorizontal />
                Settings
              </Button>
              <Button
                aria-pressed={panel !== inspector.settings}
                onClick={() => select(inspector.design)}
                variant="ghost"
              >
                <Palette />
                Design
              </Button>
            </div>
          ) : (
            <h2>{title}</h2>
          )}
          <Button
            aria-label={`Close ${title.toLowerCase()}`}
            onClick={() => {
              trigger.current?.focus({ preventScroll: true });
              select(null);
            }}
            presentation="icon"
            variant="ghost"
          >
            <X />
          </Button>
        </div>
        <div data-drawer-body="" ref={body}>
          {children}
        </div>
        {footer && <div data-drawer-footer="">{footer}</div>}
      </DockedDrawer>
    </div>
  );
}

export function MoveButtons({
  index,
  count,
  label,
  move,
}: {
  index: number;
  count: number;
  label: string;
  move: (step: number) => void;
}) {
  return (
    <>
      <Button
        aria-label={`Move ${label} up`}
        disabled={index === 0}
        onClick={() => move(-1)}
        presentation="icon"
        size="sm"
        type="button"
        variant="ghost"
      >
        <ArrowUp />
      </Button>
      <Button
        aria-label={`Move ${label} down`}
        disabled={index === count - 1}
        onClick={() => move(1)}
        presentation="icon"
        size="sm"
        type="button"
        variant="ghost"
      >
        <ArrowDown />
      </Button>
    </>
  );
}
