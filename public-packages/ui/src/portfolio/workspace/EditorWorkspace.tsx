"use client";

import { useEffect, useId, useRef, useState } from "react";

import { Button } from "../../actions/button";
import { SelectField, SelectGroup, SelectItem, SelectLabel } from "../../forms/select";
import { EditorSidebar, MobileEditorSidebar } from "./EditorSidebar";
import type { EditorWorkspaceProps } from "./types";

export function EditorWorkspace({
  active,
  mobile = false,
  actions,
  notice,
  view: controlledView,
  onViewChange,
  groups,
  heading,
  sectionIcons,
  username,
  disabled,
  locked = false,
  onNavigate,
  preview,
  children,
}: EditorWorkspaceProps) {
  const [localView, setLocalView] = useState<"edit" | "preview">("preview");
  const toolbar = useRef<HTMLDivElement>(null);
  const viewButton = useRef<HTMLButtonElement>(null);
  const sectionListId = useId();

  const [sidebarOpen, setSidebarOpen] = useState(true);
  const [mobileOpen, setMobileOpen] = useState(false);
  useEffect(() => {
    function shortcut(event: KeyboardEvent) {
      if (event.key !== "b" || !(event.metaKey || event.ctrlKey)) return;
      event.preventDefault();
      if (mobile) setMobileOpen((open) => !open);
      else setSidebarOpen((open) => !open);
    }
    window.addEventListener("keydown", shortcut);
    return () => window.removeEventListener("keydown", shortcut);
  }, [mobile]);
  const headingId = useId();
  const view = controlledView ?? localView;
  const editing = view === "edit";
  const group = groups.find((entry) => entry.items.includes(active));

  // biome-ignore lint/correctness/useExhaustiveDependencies: Bring the workspace into view when the section or view changes.
  useEffect(() => {
    const element = toolbar.current;
    if (!element) return;
    const { top, bottom } = element.getBoundingClientRect();
    const topOffset = Number.parseFloat(getComputedStyle(element).scrollMarginTop) || 0;
    if (top < topOffset || bottom > window.innerHeight) {
      element.scrollIntoView?.({ block: "start" });
    }
  }, [active, view]);

  function changeView(next: "edit" | "preview") {
    if (controlledView === undefined) setLocalView(next);
    onViewChange?.(next);
  }

  function navigate(next: string) {
    setMobileOpen(false);
    onNavigate(next);
    changeView("edit");
  }

  const sidebar = {
    active,
    disabled,
    groups,
    onNavigate: navigate,
    sectionIcons,
    sectionListId,
    username,
  };
  return (
    <div
      className="editor-workspace flex min-h-dvh w-full"
      data-slot="sidebar-wrapper"
      data-view={view}
    >
      {!mobile && <EditorSidebar {...sidebar} onOpenChange={setSidebarOpen} open={sidebarOpen} />}
      <main
        className="editor-workspace-body relative flex min-w-0 flex-1 flex-col gap-md bg-background"
        data-slot="sidebar-inset"
      >
        {heading}
        <div className="editor-workspace-main [min-width:0] [overflow:clip] [background:var(--card)] [border:1px_solid_var(--border)] [border-radius:16px]">
          <div
            className="editor-workspace-toolbar [display:flex] [gap:16px] [align-items:center] [justify-content:space-between] [min-height:64px] [padding:12px_28px] [scroll-margin-top:4.25rem] [border-bottom:1px_solid_var(--border)] max-[767px]:[flex-wrap:wrap] [padding:16px]"
            ref={toolbar}
          >
            {mobile && (
              <MobileEditorSidebar {...sidebar} onOpenChange={setMobileOpen} open={mobileOpen} />
            )}
            <p className="editor-breadcrumb [font-size:12px] [color:var(--muted-foreground)] max-[767px]:[display:none]">
              {group?.label} / {active}
            </p>
            <SelectField
              aria-label="Editor section"
              className="editor-section-picker hidden flex-1 max-md:flex"
              disabled={disabled}
              onValueChange={navigate}
              value={active}
            >
              {groups.map((entry) => (
                <SelectGroup key={entry.label}>
                  <SelectLabel>{entry.label}</SelectLabel>
                  {entry.items.map((item) => (
                    <SelectItem key={item} value={item}>
                      {item}
                    </SelectItem>
                  ))}
                </SelectGroup>
              ))}
            </SelectField>
            {!locked && (
              <Button
                disabled={disabled}
                onClick={() => changeView(editing ? "preview" : "edit")}
                ref={viewButton}
                type="button"
                variant="outline"
              >
                {editing ? "Back to preview" : "Edit"}
              </Button>
            )}
          </div>
          {notice}
          <aside
            aria-label="Draft preview"
            className="editor-preview-pane [min-width:0] [padding:24px] [background:var(--secondary)] [&_.draft-preview]:[padding:0] [margin:0] [background:transparent] [border:0] [&_.draft-preview_iframe]:[height:65dvh] max-[767px]:[padding:20px_16px]"
            hidden={editing}
          >
            {preview}
          </aside>
          {editing && (
            <section aria-labelledby={headingId}>
              <header className="editor-section-header px-md pt-md sm:px-lg [&_h2]:text-xl [&_h2]:font-semibold [&_h2]:tracking-tight">
                <h2 id={headingId}>Edit {active}</h2>
              </header>
              <div className="editor-content-pane min-w-0 p-md sm:px-lg [&_.editor-card]:min-w-0 [&_.editor-card]:rounded-xl [&_.editor-collection-item]:min-w-0 [&_.cv-preferences>h2]:col-span-full [&_.cv-preferences>p]:col-span-full [&_.cv-preferences>p]:max-w-prose">
                {children}
              </div>
              <footer className="editor-section-actions flex flex-wrap items-center justify-end gap-xs border-t border-border/60 px-md py-sm sm:px-lg [&>button]:min-h-11 max-sm:[&>button]:flex-1">
                {!locked && (
                  <Button
                    disabled={disabled}
                    onClick={() => {
                      changeView("preview");
                      viewButton.current?.focus({ preventScroll: true });
                    }}
                    type="button"
                    variant="outline"
                  >
                    Done editing
                  </Button>
                )}
                {actions}
              </footer>
            </section>
          )}
        </div>
      </main>
    </div>
  );
}
