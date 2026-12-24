"use client";

import { Fragment, useState } from "react";

import { useMessages } from "@internal/config/i18n/react";
import type {
  PageForgeAsset,
  PageForgePageDraft,
  PageForgeSectionDraft,
  PageForgeSectionTheme,
} from "@internal/types/page";
import { Button } from "@mystudio/ui/button";
import {
  ChevronDown,
  ChevronRight,
  CircleHelp,
  Columns2,
  Copy,
  FileText,
  Images,
  Layers,
  LayoutGrid,
  PanelTop,
  Plus,
  Trash2,
  Type,
} from "@mystudio/ui/icons";
import { Slider } from "@mystudio/ui/slider";
import { MoveButtons } from "@mystudio/ui/sortable-list";
import { Switch } from "@mystudio/ui/switch";
import { TextField } from "@mystudio/ui/text-field";

import { pageEditor as model, sectionName } from "../../document/pages/editor";
import {
  type GroupEdit,
  insertionSides,
  type InsertTarget as Target,
} from "../../document/pages/group-edits";
import type { DraftHistory } from "../../document/sections/history";
import { SectionCatalog } from "../section-builder/SectionCatalog";
import {
  type SectionAssistant,
  SectionProposalReview,
} from "../section-builder/SectionProposalReview";
import { BuilderDock } from "../shared/BuilderDock";
import {
  appearanceTools,
  type Category,
  LayoutSample,
  SpacingPicker,
  StylePicker,
} from "../shared/DesignFields";
import { CombineColumns, MoveSection, usePlacementDrag } from "./GroupControls";
import { type Presets, PrivatePresets } from "./PrivatePresets";
import { PageDesign, RowDesign } from "./RowDesign";
import { TemplateSections } from "./TemplateSections";

type Page = PageForgePageDraft;
export type Update = GroupEdit | ((draft: Page) => void);
type Section = Page["sections"][number];
const sectionIcons = {
  blank: PanelTop,
  faq: CircleHelp,
  gallery: Images,
  services: LayoutGrid,
  text: Type,
};
export type Panel = "catalog" | "add" | "outline" | "page" | Category | null;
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
  const t = useMessages().studio.rowDesign;
  const [pending, setPending] = useState<number>();
  const width = row.leftPercent ?? 50;
  function setWidth(value?: number) {
    setPending(undefined);
    if (value !== undefined && value !== width)
      change({ changes: { leftPercent: value }, rowId: row.id, type: "layout" });
  }
  return (
    <div className="grid gap-sm text-sm">
      <fieldset className="flex flex-wrap gap-xs">
        <legend className="mb-xs">{t.ratio}</legend>
        {[35, 50, 65].map((value) => (
          <Button
            aria-pressed={width === value}
            key={value}
            onClick={() => setWidth(value)}
            size="sm"
            variant={width === value ? "default" : "outline"}
          >
            {value} / {100 - value}
          </Button>
        ))}
      </fieldset>
      Left column {pending ?? width}%
      <Slider
        aria-label="Left column width"
        max={75}
        min={25}
        onPointerCancel={() => setPending(undefined)}
        onPointerDownCapture={() => setPending(width)}
        onValueChange={([value]) => setPending((drag) => (drag === undefined ? undefined : value))}
        onValueCommit={([value]) => setWidth(value)}
        value={[pending ?? width]}
      />
      <fieldset className="flex flex-wrap gap-xs">
        <legend className="mb-xs">{t.pin}</legend>
        {[t.pinLeft, t.pinRight, t.unpin].map((label, index) => {
          const pinSlotId = row.slots[index]?.id;
          const selected = row.pinSlotId === pinSlotId;
          return (
            <Button
              aria-pressed={selected}
              key={label}
              onClick={() => {
                if (!selected) change({ changes: { pinSlotId }, rowId: row.id, type: "layout" });
              }}
              size="sm"
              variant={selected ? "default" : "outline"}
            >
              {label}
            </Button>
          );
        })}
      </fieldset>
      <CombineColumns change={change} page={page} row={row} />
    </div>
  );
}

function containsSelection(row: Page["document"]["groups"][number], selected?: string) {
  return (
    row.id === selected ||
    row.slots.some(
      (slot) => slot.id === selected || slot.placements.some((item) => item.sectionId === selected),
    )
  );
}

export function PagePanels({
  presets,
  selected,
  selectItem,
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
  selectPanel,
  target,
}: {
  assetUrl: (id: string) => string;
  presets?: Presets;
  sectionAssistant?: SectionAssistant;
  revision: number;
  insertSection: (draft: PageForgeSectionDraft, position?: Target) => void;
  add: (kind: keyof typeof sectionIcons) => void;
  assets: PageForgeAsset[];
  busy: boolean;
  change: (update: Update) => false | DraftHistory<Page>;
  duplicate: (placementId: string) => void;
  openSection: (section: Section) => void;
  page: Page;
  panel: Panel;
  selected?: string;
  selectItem: (id?: string) => void;
  selectPanel: (value: Panel, target?: Target) => void;
  target?: Target;
}) {
  const { removeSection, placementFor } = model;
  const hasImages = assets.some((asset) => asset.status !== "revoked");
  const { deviceVisibility, sectionTools: t } = useMessages().studio;
  const drag = usePlacementDrag(change);
  function inspect(id?: string) {
    selectItem(id);
    selectPanel("page");
  }
  function changeTheme(theme: PageForgeSectionTheme) {
    change((d) => {
      d.document.theme = theme;
    });
  }
  const layout = (
    <div className="grid min-w-0 gap-md">
      <SpacingPicker
        name="Page spacing"
        scope="page"
        theme={page.document.theme}
        write={changeTheme}
      />
      <p className="text-sm text-muted-foreground">
        Rows and sections follow this spacing unless you override it.
      </p>
      <PageDesign assets={assets} change={change} document={page.document} />
      {page.document.groups.length > 0 && <h3>Row layouts</h3>}
      {page.document.groups.map((row, index) => {
        const labels = row.slots.flatMap((slot) =>
          slot.placements.map((placement) => {
            const item = page.sections.find((section) => section.id === placement.sectionId);
            return item && sectionName(item);
          }),
        );
        return (
          <details
            className="min-w-0 rounded-lg border p-sm"
            key={row.id}
            open={containsSelection(row, selected)}
          >
            <summary
              className="flex cursor-pointer items-center gap-sm"
              onClick={(event) => {
                event.preventDefault();
                selectItem(containsSelection(row, selected) ? undefined : row.id);
              }}
            >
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
                  onClick={() => selectPanel("add", { rowId: row.id, side: "right" })}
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
      <Button onClick={() => selectPanel("add")} variant="ghost">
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
      select={selectPanel}
      title={pagePanelTitle(panel, page, target)}
    >
      {panel === "catalog" ? (
        <>
          {presets && !busy && (
            <PrivatePresets
              insert={insertSection}
              key={revision}
              page={page}
              presets={presets}
              replace={(copy) =>
                Boolean(
                  change((draft) => {
                    draft.document = {
                      ...copy.document,
                      seo: draft.document.seo,
                      title: draft.document.title,
                    };
                    draft.sections = copy.sections;
                  }),
                )
              }
            />
          )}
          <TemplateSections
            assets={assets}
            assetUrl={assetUrl}
            busy={busy}
            onApply={(update) => Boolean(change(update))}
            page={page}
            target={target}
          />
          <SectionCatalog assets={assets} assetUrl={assetUrl} onAdd={insertSection} />
        </>
      ) : panel === "add" || panel === "outline" ? (
        <fieldset data-outline="" disabled={busy}>
          {panel === "add" ? (
            <>
              <div data-insert="">
                {(["blank", "text", "services", "faq", "gallery"] as const).map((kind) => {
                  const Icon = sectionIcons[kind];
                  return (
                    <Button
                      disabled={kind === "gallery" && !hasImages}
                      key={kind}
                      onClick={() => add(kind)}
                      variant="outline"
                    >
                      <Icon />
                      {kind === "blank" ? t.addBlank : <>Add {kind === "faq" ? "FAQ" : kind}</>}
                    </Button>
                  );
                })}
                <Button onClick={() => selectPanel("catalog")} variant="outline">
                  Browse catalog
                </Button>
                {target && (
                  <Button onClick={() => selectPanel("add")} variant="ghost">
                    Cancel
                  </Button>
                )}
              </div>
              {!hasImages && <small>Add an image in Site Builder to use a gallery.</small>}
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
              <Button data-menu-row="" onClick={() => inspect()} variant="outline">
                <FileText />
                <span className="min-w-0 flex-1 truncate text-left">{page.document.title}</span>
                <ChevronRight />
              </Button>
              {page.document.groups.map((row, i) => (
                <div className="grid gap-xs pl-sm" key={row.id}>
                  <div data-menu-row="">
                    {row.slots.length === 2 ? <Columns2 /> : <PanelTop />}
                    <Button
                      aria-pressed={selected === row.id}
                      className="flex-1 justify-start"
                      onClick={() => inspect(row.id)}
                      variant="ghost"
                    >
                      Row {i + 1}
                    </Button>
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
                        <Button
                          aria-pressed={selected === slot.id}
                          className="flex-1 justify-start"
                          onClick={() => inspect(slot.id)}
                          variant="ghost"
                        >
                          {row.slots.length === 1
                            ? "Full width"
                            : j === 0
                              ? "Left column"
                              : "Right column"}
                        </Button>
                        <Button
                          aria-label={`Add to row ${i + 1}, column ${j + 1}`}
                          onClick={() =>
                            selectPanel("add", { rowId: row.id, side: "inside", slotId: slot.id })
                          }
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
                          <Fragment key={p.id}>
                            <div
                              data-active={selected === section.id}
                              data-menu-row=""
                              data-placement={p.id}
                              {...drag.target(row.id, slot, p.id)}
                            >
                              <Button
                                aria-label={`Edit ${title}`}
                                aria-pressed={selected === section.id}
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
                                <MoveSection
                                  change={change}
                                  drag={drag}
                                  page={page}
                                  placement={p}
                                />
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
                            {p.visible &&
                              p.visibility &&
                              Object.values(p.visibility).includes(false) && (
                                <Button
                                  aria-label={`${deviceVisibility.all} · ${title}`}
                                  onClick={() => change({ placementId: p.id, type: "visibility" })}
                                  size="sm"
                                  variant="outline"
                                >
                                  {deviceVisibility.all}
                                </Button>
                              )}
                          </Fragment>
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
                      {insertionSides(row).map((side) => (
                        <Button
                          key={side}
                          onClick={() => selectPanel("add", { rowId: row.id, side })}
                          size="sm"
                          variant="ghost"
                        >
                          <Plus />
                          {side}
                        </Button>
                      ))}
                    </div>
                    {row.slots.length === 2 && (
                      <ColumnWidth change={change} page={page} row={row} />
                    )}
                  </details>
                </div>
              ))}
              <Button onClick={() => selectPanel("add")} variant="ghost">
                <Plus />
                Add section
              </Button>
            </>
          )}
        </fieldset>
      ) : panel === "page" ? (
        <>
          <TextField
            label="Page title"
            labelClassName="font-normal"
            onChange={(event) =>
              change((d) => {
                d.document.title = event.target.value;
              })
            }
            value={page.document.title}
          />
          {layout}
        </>
      ) : (
        <StylePicker
          category={panel ?? "Theme"}
          layout={layout}
          scope="page"
          select={selectPanel}
          theme={page.document.theme}
          write={changeTheme}
        />
      )}
    </BuilderDock>
  );
}
