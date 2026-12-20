"use client";

import { useMessages } from "@internal/config/i18n/react";
import type {
  PageForgeAsset,
  PageForgePageDraft,
  PageForgeSectionDraft,
  PageForgeSectionTheme,
} from "@internal/types/page";
import { Button } from "@mydevstudio/ui/button";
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
} from "@mydevstudio/ui/icons";
import { Slider } from "@mydevstudio/ui/slider";
import { MoveButtons } from "@mydevstudio/ui/sortable-list";
import { Switch } from "@mydevstudio/ui/switch";
import { TextField } from "@mydevstudio/ui/text-field";

import { pageEditor as model, sectionName } from "../../pages/editor";
import {
  type GroupEdit,
  insertionSides,
  type InsertTarget as Target,
} from "../../pages/group-edits";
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
import { PageDesign, RowDesign } from "./RowDesign";

type Page = PageForgePageDraft;
export type Update = GroupEdit | ((draft: Page) => void);
type Section = Page["sections"][number];
const sectionIcons = { faq: CircleHelp, gallery: Images, services: LayoutGrid, text: Type };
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

export function PagePanels({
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
  sectionAssistant?: SectionAssistant;
  revision: number;
  insertSection: (draft: PageForgeSectionDraft, position?: Target) => void;
  add: (kind: keyof typeof sectionIcons) => void;
  assets: PageForgeAsset[];
  busy: boolean;
  change: (update: Update) => void;
  duplicate: (placementId: string) => void;
  openSection: (section: Section) => void;
  page: Page;
  panel: Panel;
  selectPanel: (value: Panel, target?: Target) => void;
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
                <Button onClick={() => selectPanel("catalog")} variant="outline">
                  Browse catalog
                </Button>
                {target && (
                  <Button onClick={() => selectPanel("add")} variant="ghost">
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
              <Button data-menu-row="" onClick={() => selectPanel("page")} variant="outline">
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
