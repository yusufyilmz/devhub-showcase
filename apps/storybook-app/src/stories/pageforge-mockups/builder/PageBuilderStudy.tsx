import css from "./pageBuilder.module.css";
import shared from "./playground.module.css";

import { useEffect, useState } from "react";

import { Button } from "@mystudio/ui/button";
import {
  ArrowLeft,
  Check,
  ChevronDown,
  Columns3,
  Eye,
  Layers,
  Plus,
  Redo2,
  Undo2,
} from "@mystudio/ui/icons";
import { Input } from "@mystudio/ui/input";
import { Popover, PopoverContent, PopoverTrigger } from "@mystudio/ui/popover";
import { PreviewFrame } from "@mystudio/ui/preview-frame";
import { PreviewToolbar } from "@mystudio/ui/preview-toolbar";
import { Sidebar } from "@mystudio/ui/sidebar";
import { ThemeScopeProvider } from "@mystudio/ui/theme/providers";
import { Toolbar } from "@mystudio/ui/toolbar";

import { Choices } from "./Choices";
import { FloatingTools, ToolPanel, toolGroups, usePanels } from "./FloatingTools";
import type { Autosave } from "./LocalStudy";
import type { PageSnapshot } from "./local-draft";
import { PageCanvas, PageContent } from "./PageCanvas";
import { AddPanel, OutlinePanel, SettingsPanel, ThemePanel, type ToolsProps } from "./PageTools";
import { type Edge, type Item, slotName, type Template } from "./page-model";
import { SectionPlayground } from "./SectionPlayground";
import { SectionPreview } from "./SectionPreview";
import { type Study, usePageStudy } from "./usePageStudy";

function Pages({ study }: { study: Study }) {
  const [open, setOpen] = useState(false);
  const [name, setName] = useState("");
  const [template, setTemplate] = useState<Template>("blank");
  return (
    <Popover onOpenChange={setOpen} open={open}>
      <PopoverTrigger asChild>
        <Button
          aria-label={`Pages · ${study.page.name}`}
          className={css.picker}
          size="sm"
          variant="ghost"
        >
          <span>{study.page.name}</span>
          <ChevronDown />
        </Button>
      </PopoverTrigger>
      <PopoverContent align="start" className={css.pages} title="Pages">
        <div className="grid gap-sm">
          {study.pages.map(({ history: { present: p } }, i) => (
            <Button
              key={p.id}
              onClick={() => {
                study.switchPage(i);
                setOpen(false);
              }}
              size="sm"
              variant="ghost"
            >
              <span className="truncate">{p.name}</span>
              {i === study.index && <Check />}
            </Button>
          ))}
          <form
            className="grid gap-sm border-t border-border pt-sm"
            onSubmit={(e) => {
              e.preventDefault();
              if (!name.trim()) return;
              study.create(name.trim(), template);
              setOpen(false);
              setName("");
              setTemplate("blank");
            }}
          >
            <Input
              aria-label="Page name"
              maxLength={70}
              onChange={(e) => setName(e.target.value)}
              placeholder="New page name"
              value={name}
            />
            <Choices
              choose={setTemplate}
              name="Starting point"
              options={["blank", "split", "portfolio"]}
              value={template}
            />
            <Button disabled={!name.trim()} type="submit">
              <Plus />
              Add page
            </Button>
          </form>
        </div>
      </PopoverContent>
    </Popover>
  );
}

function Top({
  study,
  sidebars,
  toggleSidebars,
}: {
  study: Study;
  sidebars: boolean;
  toggleSidebars?: () => void;
}) {
  const { preview, history, zoom } = study;
  return (
    <header className={css.top}>
      <div className={css.line}>
        <Layers aria-hidden="true" className={css.logo} />
        <span className={css.crumb}>
          Mira Sato <span>/</span>
        </span>
        <Pages study={study} />
      </div>
      <fieldset aria-label="Preview zoom" className={css.switches}>
        {["Fit", "75%", "100%"].map((v) => (
          <Button
            aria-pressed={zoom === v}
            key={v}
            onClick={() => study.setZoom(v)}
            size="sm"
            variant="ghost"
          >
            {v}
          </Button>
        ))}
      </fieldset>
      <div className={css.actions}>
        {!preview && (
          <>
            {toggleSidebars && (
              <Button
                aria-pressed={sidebars}
                onClick={toggleSidebars}
                size="sm"
                variant={sidebars ? "outline" : "ghost"}
              >
                <Columns3 aria-hidden="true" />
                Sidebars
              </Button>
            )}
            <Button
              aria-label="Undo"
              disabled={!history.past.length}
              onClick={() => study.travel("undo")}
              presentation="icon"
              size="sm"
              title="Undo"
              variant="ghost"
            >
              <Undo2 />
            </Button>
            <Button
              aria-label="Redo"
              disabled={!history.future.length}
              onClick={() => study.travel("redo")}
              presentation="icon"
              size="sm"
              title="Redo"
              variant="ghost"
            >
              <Redo2 />
            </Button>
          </>
        )}
        <Button onClick={() => study.setPreview(!preview)} size="sm">
          {preview ? (
            <>
              <ArrowLeft />
              Edit page
            </>
          ) : (
            <>
              <Eye />
              Preview
            </>
          )}
        </Button>
      </div>
    </header>
  );
}

function previewPath({ drag, preview, page, group, slot, item }: Study) {
  if (drag) return "Drop into a column";
  if (preview) return `Preview / ${page.name}`;
  const path = ["Page Builder", page.name];
  if (group) {
    path.push(
      slot && group.slots.length > 1
        ? slotName(page, group, slot)
        : `Group ${page.groups.indexOf(group) + 1}`,
    );
  }
  if (item) path.push(item.kind);
  return path.join(" / ");
}

type PagePanelProps = ToolsProps & {
  panel: ReturnType<typeof usePanels>;
  sidebars: boolean;
  side: "left" | "right";
};

function PagePanel({ panel, sidebars, side, ...tools }: PagePanelProps) {
  const { study } = tools;
  const { page, group, slot, item } = study;
  const left = side === "left";
  const controls = toolGroups[left ? 0 : 1];
  const active = sidebars ? panel.open : panel.current;
  const selected =
    controls.actions.find(({ id }) => id === active)?.id ?? (left ? "outline" : "settings");
  const scope = selected === "outline" ? page : (item ?? slot ?? group ?? page);
  return (
    <Sidebar
      aria-label={left ? "Page structure" : "Inspector"}
      className={css.sidebar}
      data-side={side}
      header={
        sidebars && (
          <Toolbar aria-label={controls.label} className={css.panelTabs}>
            {controls.actions.map(({ id, label, Icon }) => (
              <Button
                aria-pressed={selected === id}
                key={id}
                onClick={() => panel.show(id)}
                size="sm"
                variant="ghost"
              >
                <Icon aria-hidden="true" />
                {id === "settings" ? "Settings" : label}
              </Button>
            ))}
          </Toolbar>
        )
      }
    >
      <div
        className={css.panelContent}
        key={`${selected}-${scope.id}-${selected === "settings" ? (study.part ?? "") : (study.edge ?? "")}`}
      >
        {selected === "insert" && <AddPanel {...tools} />}
        {selected === "outline" && (
          <OutlinePanel
            {...tools}
            showPageTheme={() => {
              study.select(page.id);
              study.show(page.id);
              panel.show("theme");
            }}
          />
        )}
        {selected === "settings" && <SettingsPanel {...tools} />}
        {selected === "theme" && <ThemePanel {...tools} />}
      </div>
    </Sidebar>
  );
}

function FocusedSection({ study, item, reset }: { study: Study; item: Item; reset: () => void }) {
  if (!study.session) return null;
  return (
    <ThemeScopeProvider mode="dark" theme="platform">
      <SectionPlayground
        editor
        local={
          study.saveSection
            ? { initial: study.session.restored, save: study.saveSection }
            : undefined
        }
        session={{
          ...study.session,
          finish: (sheet) => {
            reset();
            study.finishSection(sheet);
          },
          phone: study.phone,
          render: (section, picking) =>
            section.id === item.section.id ? (
              <div className={css.focused} data-kind={item.kind}>
                <PageContent embedded item={{ ...item, section }} picking={picking} />
              </div>
            ) : (
              <SectionPreview picking={picking} section={section} />
            ),
          title: `${study.page.name} / ${item.kind}`,
        }}
        simple
      />
    </ThemeScopeProvider>
  );
}

function selectionLabel({ item, slot, group }: Study) {
  if (item) return "Section";
  if (slot) return "Column";
  return group ? "Group" : "Page";
}

export function PageBuilderStudy({
  blank = false,
  initialPhone = false,
  initialSidebars = false,
  local,
}: {
  local?: Autosave<PageSnapshot>;
  blank?: boolean;
  initialPhone?: boolean;
  initialSidebars?: boolean;
}) {
  const study = usePageStudy(blank, initialPhone, initialSidebars, local);
  const { page, preview, item } = study;
  const panel = usePanels(true, !preview, true, study.phone);
  const { pinned, setPinned, setEdge } = study;
  // An edge target belongs to a single visit to Add, including the floating drawer.
  useEffect(() => {
    if (panel.open !== "insert" || preview) setEdge(undefined);
  }, [panel.open, preview, setEdge]);
  const wide = panel.dockPosition === "sides";
  const sidebars = !preview && wide && pinned;
  function toggleSidebars() {
    panel.reset();
    setPinned(!pinned);
  }
  function open(id: string, part?: string) {
    study.select(id, part);
    panel.show("settings");
  }
  function insertAt(id: string, edge?: Edge) {
    study.select(id, undefined, edge);
    panel.show("insert");
  }
  function dismissActiveTool() {
    if (study.drag) study.stopDrag();
    else if (preview) study.setPreview(false);
    else if (panel.open) panel.close();
  }
  const props = { insertAt, open, study };
  const editor = {
    ...props,
    backToPage: sidebars ? () => open(page.id) : panel.close,
    close: panel.close,
    panel,
    sidebars,
  };
  const device = study.phone ? "phone" : "desktop";
  if (study.session && item)
    return <FocusedSection item={item} reset={panel.reset} study={study} />;
  return (
    <ThemeScopeProvider mode="dark" theme="platform">
      <main
        className={`${shared.builder} ${css.builder}`}
        data-dock={panel.dockPosition}
        data-dragging={!!study.drag}
        data-editing={!preview}
        data-sidebars={sidebars}
        data-simple="true"
        onClickCapture={sidebars ? undefined : panel.dismissOutside}
        onContextMenuCapture={sidebars ? undefined : panel.dismissOutside}
        onKeyDown={(event) => {
          if (event.defaultPrevented || !event.currentTarget.contains(event.target as Node)) return;
          if (event.key === "Escape") dismissActiveTool();
          if (
            !preview &&
            (event.metaKey || event.ctrlKey) &&
            event.key.toLowerCase() === "z" &&
            !(event.target as Element).closest("input,textarea,[contenteditable]")
          ) {
            event.preventDefault();
            study.travel(event.shiftKey ? "redo" : "undo");
          }
        }}
        onPointerDownCapture={sidebars ? undefined : panel.rememberPress}
      >
        <Top sidebars={sidebars} study={study} toggleSidebars={wide ? toggleSidebars : undefined} />
        {sidebars && <PagePanel {...editor} side="left" />}
        <PreviewFrame address={previewPath(study)} className={css.frame} device={device}>
          <PreviewToolbar
            appearance={study.appearance}
            className={css.views}
            device={device}
            labels={{ dark: "Page dark", light: "Page light" }}
            onAppearanceChange={study.setAppearance}
            onDeviceChange={(next) => {
              panel.reset();
              study.setPhone(next === "phone");
            }}
          />
          <PageCanvas {...props} />
        </PreviewFrame>
        {sidebars ? (
          <PagePanel {...editor} side="right" />
        ) : (
          <>
            <FloatingTools panel={panel} settingsLabel={selectionLabel(study)} />
            {!preview && panel.current && (
              <ToolPanel panel={panel} side={panel.left ? "left" : "right"}>
                <PagePanel {...editor} side={panel.left ? "left" : "right"} />
              </ToolPanel>
            )}
          </>
        )}
      </main>
    </ThemeScopeProvider>
  );
}
