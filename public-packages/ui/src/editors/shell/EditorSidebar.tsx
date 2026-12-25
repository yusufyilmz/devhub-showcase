"use client";

import { FileText, PanelLeft } from "lucide-react";

import { Button } from "../../actions/button";
import { Sidebar, SidebarNavRow } from "../../navigation/sidebar";
import { Sheet, SheetContent, SheetTrigger } from "../../overlays/drawer/Sheet";
import type { EditorWorkspaceProps } from "./types";

type SidebarProps = Pick<
  EditorWorkspaceProps,
  "active" | "disabled" | "groups" | "onNavigate" | "sectionIcons" | "username"
> & {
  sectionListId: string;
  open: boolean;
  onOpenChange: (open: boolean) => void;
};

function Sections({ active, disabled, groups, onNavigate, sectionIcons, open }: SidebarProps) {
  return groups
    .filter(({ items }) => items.length)
    .map(({ label, items }) => (
      <div className="grid gap-xs" key={label}>
        <p className={open ? "px-xs py-s text-xs font-medium text-muted-foreground" : "sr-only"}>
          {label}
        </p>
        {items.map((item) => {
          const Icon = sectionIcons?.[item] ?? FileText;
          return (
            <SidebarNavRow
              active={active === item}
              aria-current={active === item ? "page" : undefined}
              aria-disabled={disabled}
              className="aria-disabled:cursor-not-allowed aria-disabled:opacity-50"
              icon={<Icon aria-hidden="true" />}
              key={item}
              label={item}
              onClick={() => {
                if (!disabled) onNavigate(item);
              }}
              {...(disabled ? { disabled: true } : {})}
              {...(!open ? { title: item } : {})}
            />
          );
        })}
      </div>
    ));
}

export function EditorSidebar(props: SidebarProps) {
  const { open, onOpenChange, sectionListId, username } = props;
  const name = username || "Your draft";
  return (
    <div className={open ? "w-[232px] shrink-0" : "w-[64px] shrink-0"}>
      <nav
        aria-label="Editor sections"
        className="fixed start-0 top-[var(--studio-masthead-height,0px)] z-20 h-[calc(100dvh-var(--studio-masthead-height,0px))] w-[inherit]"
        data-slot="sidebar-container"
        id={sectionListId}
      >
        <Sidebar
          aria-label="Portfolio draft"
          className="w-full"
          data-collapsible={open ? undefined : "icon"}
          footer={
            <div className="flex min-w-0 items-center gap-xs">
              <span className="grid size-8 shrink-0 place-items-center rounded-lg bg-primary text-sm text-primary-foreground">
                {name.slice(0, 1).toUpperCase()}
              </span>
              {open && (
                <div className="grid min-w-0 text-xs">
                  <span className="truncate font-medium">{name}</span>Portfolio draft
                </div>
              )}
            </div>
          }
          header={
            <>
              {open && (
                <div className="grid min-w-0 flex-1 text-sm font-medium">
                  Your portfolio<span className="truncate text-xs font-normal">{name}</span>
                </div>
              )}
              <Button
                aria-controls={sectionListId}
                aria-expanded={open}
                aria-label={open ? "Collapse sidebar" : "Expand sidebar"}
                onClick={() => onOpenChange(!open)}
                presentation="icon"
                variant="ghost"
              >
                <PanelLeft aria-hidden="true" />
              </Button>
            </>
          }
          state={open ? "expanded" : "icon"}
        >
          <Sections {...props} />
        </Sidebar>
      </nav>
    </div>
  );
}

export function MobileEditorSidebar(props: SidebarProps) {
  return (
    <Sheet onOpenChange={props.onOpenChange} open={props.open}>
      <SheetTrigger asChild>
        <Button aria-label="Expand sidebar" presentation="icon" variant="ghost">
          <PanelLeft aria-hidden="true" />
        </Button>
      </SheetTrigger>
      <SheetContent description={props.username || "Your draft"} side="left" title="Your portfolio">
        <nav aria-label="Editor sections" id={props.sectionListId}>
          <Sections {...props} />
        </nav>
      </SheetContent>
    </Sheet>
  );
}
