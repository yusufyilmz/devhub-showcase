import styles from "./playground.module.css";

import { type ReactNode, useState } from "react";

import {
  applySectionCommands,
  beginDividerDrag,
  constrainDividerDrag,
  resizeDivider,
  type SectionCommand,
  type SectionSize,
  sectionFits,
  sectionMinimumSize,
} from "@internal/pageforge/sections";
import type { PageForgeSectionDraft } from "@internal/types/page";
import { Button } from "@mydevstudio/ui/button";
import { Columns2, Eye, EyeOff, Monitor, Rows2, Smartphone, Trash2 } from "@mydevstudio/ui/icons";
import { SectionBackground } from "@mydevstudio/ui/section-background";
import { SegmentedControl } from "@mydevstudio/ui/segmented-control";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@mydevstudio/ui/tabs";

import { previewTheme, readAppearance, setSectionAppearance } from "./appearance";
import { Choices } from "./Choices";
import { ComponentCustomizer, canCustomize } from "./ComponentCustomizer";
import { SectionFields } from "./ContentFields";
import { ContentSettings } from "./ContentSettings";
import { images, isHidden, outline, place, removeCell, slots, toggleVisibility } from "./fixtures";
import { ThemeControls, VisualPicker } from "./InspectorControls";
import { replaceDraft } from "./inserts";
import { PartInspector } from "./PartInspector";
import { type Edit, parts } from "./parts";
import type { InspectorProps } from "./SectionPlayground";

type PanelProps = InspectorProps & { children: ReactNode };
export function Outline({
  sheet,
  slot,
  update,
  select,
  title,
  children,
}: PanelProps & { title: string; select: (id: string) => void }) {
  const hidden = sheet.hidden ?? [];
  return (
    <aside aria-label={title} className={styles.rail}>
      <h2 className="text-sm font-semibold">{title}</h2>
      <div className="grid gap-xs">
        {outline(sheet.layout.rows).map((entry) => {
          const { cell, path, axis, depth } = entry;
          const name = cell.placementId
            ? sheet.sections[cell.placementId].document.name
            : undefined;
          const off = hidden.includes(cell.id);
          const parentHidden = entry.ancestors.some((id) => hidden.includes(id));
          const Icon = axis === "rows" ? Rows2 : Columns2;
          const label = path.split(" / ").at(-1);
          const target = cell.split ? slots(cell.split.cells)[0].cell.id : cell.id;
          return (
            <div
              className={styles.entry}
              data-current={slot.cell.id === cell.id}
              data-muted={isHidden(sheet, entry)}
              key={cell.id}
              style={{ marginInlineStart: Math.min(3, depth) * 12 }}
            >
              <button
                aria-pressed={slot.cell.id === cell.id}
                className={styles.pick}
                onClick={() => select(target)}
                title={`Select ${path}`}
                type="button"
              >
                <Icon aria-hidden="true" className="size-4 shrink-0" />
                <span>
                  {name ?? label}
                  <small>
                    {name
                      ? label
                      : cell.split
                        ? `${cell.split.cells.length} ${cell.split.axis}`
                        : "Empty"}
                  </small>
                </span>
              </button>
              <Button
                aria-label={(off ? "Show " : "Hide ") + path}
                disabled={parentHidden}
                onClick={() => update(toggleVisibility(sheet, cell.id))}
                presentation="icon"
                size="sm"
                title={off ? "Show" : "Hide"}
                variant="ghost"
              >
                {off ? <EyeOff /> : <Eye />}
              </Button>
              <Button
                aria-label={`Delete ${path}`}
                disabled={parentHidden || entry.siblings.length === 1}
                onClick={() => update(removeCell(sheet, cell.id))}
                presentation="icon"
                size="sm"
                title={`Delete ${path}`}
                variant="ghost"
              >
                <Trash2 />
              </Button>
            </div>
          );
        })}
      </div>
      {isHidden(sheet, slot) ? (
        <p className="text-sm text-muted-foreground">
          Show the hidden row or column to change its layout.
        </p>
      ) : (
        children
      )}
    </aside>
  );
}

export function DeviceBar({
  phone,
  setPhone,
  drag,
  hint,
}: {
  phone: boolean;
  setPhone: (v: boolean) => void;
  drag: InspectorProps["drag"];
  hint?: string;
}) {
  return (
    <div className={styles.bar}>
      <SegmentedControl
        aria-label="Canvas size"
        onValueChange={(v) => setPhone(v === "phone")}
        options={[
          {
            label: (
              <>
                <Monitor className="mr-1 size-4" /> Desktop
              </>
            ),
            value: "desktop",
          },
          {
            label: (
              <>
                <Smartphone className="mr-1 size-4" /> Phone
              </>
            ),
            value: "phone",
          },
        ]}
        value={phone ? "phone" : "desktop"}
      />
      <span className="text-xs text-muted-foreground" role="status">
        {drag.active
          ? "Choose a highlighted cell"
          : phone
            ? "Stacked preview · Resize on desktop"
            : (hint ?? "Click text to edit · Drag borders to resize")}
      </span>
    </div>
  );
}

type SettingsProps = InspectorProps & {
  docked?: boolean;
  themeOnly?: boolean;
  sectionOnly?: boolean;
  active?: string;
  choose: (id: string) => void;
  minimums: ReadonlyMap<string, SectionSize>;
};
function SplitPresets({ sheet, slot, update, minimums }: SettingsProps) {
  const { siblings, axis, cell } = slot;
  if (siblings.length < 2) return null;
  const index = Math.min(siblings.indexOf(cell), siblings.length - 2);
  const divider = { afterId: siblings[index + 1].id, beforeId: siblings[index].id };
  const bounds = constrainDividerDrag(
    beginDividerDrag(sheet.layout, divider, { clientX: 0, clientY: 0 }, 100),
    minimums,
  );
  return (
    <div className="grid gap-s">
      <h3 className="text-xs font-medium">
        {axis === "rows" ? "Rows" : "Columns"} {index + 1} and {index + 2}
      </h3>
      <div className="flex flex-wrap gap-xs">
        {[30, 50, 70].map((value) => (
          <Button
            aria-pressed={Math.round(100 * bounds.initial) === value}
            disabled={value / 100 < bounds.min || value / 100 > bounds.max}
            key={value}
            onClick={() => {
              const layout = resizeDivider(sheet.layout, divider, value / 100);
              if (layout !== sheet.layout) update({ ...sheet, layout });
            }}
            size="sm"
            variant="outline"
          >
            {value} / {100 - value}
          </Button>
        ))}
      </div>
    </div>
  );
}

function ThemeFields({
  settings,
  section,
  edit,
  layout,
}: {
  settings: SettingsProps;
  section?: PageForgeSectionDraft;
  edit: Edit;
  layout: ReactNode;
}) {
  const { sheet, slot, update } = settings;
  const placement = slot.cell.placementId;
  const [wholePage, setWholePage] = useState(
    !settings.sectionOnly && (!!settings.themeOnly || !section),
  );
  if (settings.sectionOnly && !section)
    return (
      <p className="text-sm text-muted-foreground">
        Add content to this cell to change its design.
      </p>
    );
  const local = !wholePage && section && placement;
  const scope = local ? readAppearance(section, sheet.appearances?.[local]) : sheet.theme;
  const background = section?.document.background;
  function change(values: NonNullable<typeof scope>) {
    if (!local || !section) {
      update({ ...sheet, theme: Object.keys(values).length ? values : undefined });
      return;
    }
    const { section: next, appearance } = setSectionAppearance(section, values);
    const appearances = { ...sheet.appearances };
    if (appearance) appearances[local] = appearance;
    else delete appearances[local];
    update({ ...replaceDraft(sheet, local, next), appearances });
  }
  return (
    <div className={styles.panel}>
      {section && !settings.sectionOnly && (
        <Choices
          choose={(v) => setWholePage(v === "page")}
          name="Apply to"
          options={["section", "page"] as const}
          value={wholePage ? "page" : "section"}
        />
      )}
      <ThemeControls
        change={change}
        inheritedMode={local ? previewTheme(sheet.theme).mode : undefined}
        layout={
          local ? (
            <div className={styles.panel}>
              {layout}
              <VisualPicker
                choose={(effect) => edit({ fields: { background: { effect } }, type: "set" })}
                name="Background"
                options={["none", "aurora", "mesh", "orbs"] as const}
                preview={(effect) => (
                  <SectionBackground
                    className="h-14 overflow-hidden rounded-md bg-background"
                    effect={effect}
                  />
                )}
                value={background?.effect ?? "none"}
              />
            </div>
          ) : (
            <div className="grid gap-md">
              <SplitPresets {...settings} />
              <p className="text-sm text-muted-foreground">
                Select a row or column on the canvas to adjust its borders.
              </p>
            </div>
          )
        }
        scope={local ? "section" : "page"}
        theme={scope}
        title={local ? `${section?.document.name} theme` : "Page theme"}
      />
      <Button
        disabled={!scope || !Object.keys(scope).length}
        onClick={() => change({})}
        size="sm"
        variant="outline"
      >
        {local ? "Inherit page theme" : "Reset page theme"}
      </Button>
    </div>
  );
}

export function EditorSettings(props: SettingsProps) {
  const { sheet, slot, space, update, active, choose } = props;
  const placement = slot.cell.placementId;
  const section = placement ? sheet.sections[placement] : undefined;
  const edit: Edit = (command, gesture) => {
    if (!section || !placement) return;
    const draft = applySectionCommands(section, Array.isArray(command) ? command : [command]);
    if (draft !== section && sectionFits(space, sectionMinimumSize(draft)))
      update(replaceDraft(sheet, placement, draft), slot.cell.id, gesture);
  };
  const layoutFields = (
    <div className={styles.panel}>
      <SplitPresets {...props} />
      {!section && (
        <p className="text-sm text-muted-foreground">
          {props.docked
            ? "Open Add to choose a section or block."
            : "Drag a section or pick a block below the page."}
        </p>
      )}
      {section && placement && (
        <>
          <ContentSettings
            apply={(next) => update(replaceDraft(sheet, placement, next))}
            edit={edit}
            placement={placement}
            section={section}
          />
          <CoverSettings edit={edit} section={section} space={space} />
        </>
      )}
    </div>
  );
  const themeFields = (
    <ThemeFields edit={edit} layout={layoutFields} section={section} settings={props} />
  );
  if (props.themeOnly)
    return (
      <aside aria-label="Design" className={styles.rail}>
        {themeFields}
      </aside>
    );
  const part = parts(section?.document.content ?? []).find((p) => p.node.id === active);
  if (section && active && (part || active === "footer" || active === "cover")) {
    return (
      <PartInspector
        active={active}
        choose={choose}
        edit={edit}
        key={active}
        part={part}
        section={section}
      />
    );
  }
  return (
    <aside aria-label="Properties" className={styles.rail}>
      <h2 className="text-base font-semibold">{section?.document.name ?? slot.path}</h2>
      <Tabs defaultValue={active === "header" ? "content" : "layout"} key={active}>
        <TabsList aria-label="Properties" className="w-full [&_button]:px-xs [&_button]:text-xs">
          <TabsTrigger value="layout">Layout</TabsTrigger>
          <TabsTrigger disabled={!section} value="content">
            Content
          </TabsTrigger>
          {section && canCustomize(section) && (
            <TabsTrigger value="customize">Customize</TabsTrigger>
          )}
          {!props.docked && (
            <TabsTrigger disabled={!section} value="theme">
              Design
            </TabsTrigger>
          )}
        </TabsList>
        <TabsContent value="layout">{layoutFields}</TabsContent>
        <TabsContent value="content">
          <div className={styles.panel}>
            {section && (
              <SectionFields
                choose={choose}
                clear={() => update(place(sheet, slot.cell))}
                edit={edit}
                section={section}
              />
            )}
          </div>
        </TabsContent>
        {section && (
          <TabsContent value="customize">
            <ComponentCustomizer edit={edit} section={section} />
          </TabsContent>
        )}
        {!props.docked && <TabsContent value="theme">{themeFields}</TabsContent>}
      </Tabs>
    </aside>
  );
}

function CoverSettings({
  section,
  space,
  edit,
}: {
  section: PageForgeSectionDraft;
  space: SectionSize;
  edit: (command: SectionCommand) => void;
}) {
  const { cover } = section.document;
  const coverImage = cover ?? { ...images[0], enabled: false };
  const withCover = { ...coverImage, enabled: true };
  const fitsCover = sectionFits(
    space,
    sectionMinimumSize({ ...section, document: { ...section.document, cover: withCover } }),
  );
  return (
    <div className="grid gap-sm">
      <Button
        disabled={!cover?.enabled && !fitsCover}
        onClick={() =>
          edit({
            fields: { cover: { ...coverImage, enabled: !cover?.enabled } },
            type: "set",
          })
        }
        size="sm"
        variant="outline"
      >
        {!cover ? "Add cover" : cover.enabled ? "Hide cover" : "Show cover"}
      </Button>
      {cover?.enabled && (
        <>
          <Choices
            choose={(aspect) => edit({ fields: { cover: { ...cover, aspect } }, type: "set" })}
            name="Aspect ratio"
            options={["1:1", "3:2", "16:9"] as const}
            value={cover.aspect ?? "3:2"}
          />
          <Choices
            choose={(crop) => edit({ fields: { cover: { ...cover, crop } }, type: "set" })}
            name="Crop"
            options={["fill", "fit"] as const}
            value={cover.crop ?? "fill"}
          />
        </>
      )}
    </div>
  );
}
