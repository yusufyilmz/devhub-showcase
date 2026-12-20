"use client";

import { type ReactNode, useId } from "react";

import {
  getPortfolioSections,
  getSectionItems,
  type PortfolioProfile,
  type PortfolioSection,
  type PortfolioSectionId,
  type PortfolioSectionSettings,
  type SectionRendererId,
  sectionRegistry,
  sectionRendererViews,
} from "@internal/types";
import { Button } from "@mydevstudio/ui/button";
import { Card } from "@mydevstudio/ui/card";
import { Checkbox } from "@mydevstudio/ui/checkbox";
import { Label as LibraryLabel } from "@mydevstudio/ui/label";
import { LibraryPicker } from "@mydevstudio/ui/library-picker";
import { SegmentedControl } from "@mydevstudio/ui/segmented-control";

import { SectionPreviewSurface } from "../section-catalog/LiveSectionPreview";
import { SectionCatalogPreview } from "../section-catalog/SectionCatalogPreview";
import { ConfiguredSection } from "../sections/configured/configured-section";
import { sectionSettingsEditorStyles } from "./styles";
import type { SectionSettingsEditorOptions } from "./types";

const names: Record<string, string> = {
  accordion: "Accordion",
  cards: "Cards",
  carousel: "Carousel",
  gallery: "Gallery",
  list: "List",
  paragraphs: "Paragraphs",
  tabs: "Tabs",
  timeline: "Timeline",
};

function SectionLayoutPicker({
  profile,
  section,
  selectedRenderer,
  onSelect,
  settings,
  onDirection,
  inclusionToolbar,
  renderItemControl,
}: {
  profile: PortfolioProfile;
  section: PortfolioSection;
  selectedRenderer?: SectionRendererId;
  onSelect: (renderer: SectionRendererId | undefined) => void;
  settings: NonNullable<PortfolioSectionSettings[PortfolioSectionId]>;
  onDirection: (direction: "row" | "column") => void;
  inclusionToolbar: ReactNode;
  renderItemControl: (id: string) => ReactNode;
}) {
  const previewId = useId();
  const definition = sectionRegistry[section.kind];
  const view = selectedRenderer ? sectionRendererViews[selectedRenderer] : undefined;
  const selectedDirection = settings.direction ?? (view === "list" ? "column" : "row");
  const choices = [
    { label: "Layout default", renderer: undefined },
    ...definition.renderers.map((renderer) => ({
      label:
        renderer === "skill-groups"
          ? "Groups"
          : (names[sectionRendererViews[renderer]] ?? renderer),
      renderer,
    })),
  ];
  return (
    <div className="grid min-w-0 gap-3">
      <fieldset className="flex min-w-0 flex-wrap gap-2 border-0 p-0">
        <legend className="mb-2 text-sm font-semibold">Display style</legend>
        <SegmentedControl
          aria-label="Display style"
          onValueChange={(value) =>
            onSelect(choices.find(({ renderer }) => (renderer ?? "default") === value)?.renderer)
          }
          options={choices.map(({ label, renderer }) => ({ label, value: renderer ?? "default" }))}
          presentation="toggle-group"
          value={selectedRenderer ?? "default"}
        />
      </fieldset>
      {view && ["cards", "gallery", "list"].includes(view) && (
        <fieldset className="flex flex-wrap gap-2 border-0 p-0">
          <legend className="mb-2 text-sm font-semibold">Arrangement</legend>
          <SegmentedControl
            aria-label="Arrangement"
            onValueChange={(value) => onDirection(value === "column" ? "column" : "row")}
            options={[
              { label: "Row", value: "row" },
              { label: "Column", value: "column" },
            ]}
            presentation="toggle-group"
            value={selectedDirection}
          />
        </fieldset>
      )}
      <div id={previewId}>
        <SectionPreviewSurface label={`${definition.name} live preview`}>
          {inclusionToolbar}
          {section.settings.visible ? (
            <ConfiguredSection
              emptyState={
                <p className="py-4 text-sm text-muted-foreground">No items to preview.</p>
              }
              previewId={`${previewId}-section`}
              profile={profile}
              renderItemControl={renderItemControl}
              section={section}
              showEducationExample
            />
          ) : (
            <p className="py-4 text-sm text-muted-foreground">Section hidden.</p>
          )}
        </SectionPreviewSurface>
      </div>
    </div>
  );
}

function SectionSettingsPanel({
  profile,
  section,
  onChange,
}: SectionSettingsEditorOptions & { section: PortfolioSection }) {
  function update(kind: PortfolioSectionId, value: PortfolioSectionSettings[PortfolioSectionId]) {
    onChange({ ...profile, sectionSettings: { ...profile.sectionSettings, [kind]: value } });
  }
  const kind = section.kind;
  const settings = profile.sectionSettings?.[kind] ?? {};
  const allItems = getSectionItems(profile, kind);
  const items =
    kind === "projects"
      ? getSectionItems(
          { ...profile, projects: profile.projects.filter((project) => project.public) },
          kind,
        )
      : allItems;
  const included = (id: string) => settings.itemIds?.includes(id) ?? true;
  const itemControl = (id: string) => {
    const item = items.find((entry) => entry.id === id);
    if (!item) return null;
    const title = item.title.trim() || "Untitled item";
    return (
      <LibraryLabel className="flex min-w-0 items-start gap-2 text-sm">
        <Checkbox
          aria-label={`Include ${title}`}
          checked={included(id)}
          className="mt-1 shrink-0 accent-primary"
          onCheckedChange={(checked) => {
            const selected = settings.itemIds ?? allItems.map((entry) => entry.id);
            update(kind, {
              ...settings,
              itemIds:
                checked === true ? [...selected, id] : selected.filter((entry) => entry !== id),
            });
          }}
        />
        {included(id) ? "Include" : title}
      </LibraryLabel>
    );
  };
  const excluded = items.filter(({ id }) => !included(id));
  return (
    <fieldset className="grid min-w-0 gap-4 border-0 p-0">
      <legend className="sr-only">{sectionRegistry[kind].name}</legend>
      <LibraryLabel className="flex items-center gap-2 [&_input]:accent-primary">
        <Checkbox
          checked={settings.visible ?? true}
          onCheckedChange={(checked) => update(kind, { ...settings, visible: checked === true })}
        />{" "}
        Show section
      </LibraryLabel>
      <SectionLayoutPicker
        inclusionToolbar={
          items.length > 0 && (
            <fieldset className="my-3 grid min-w-0 gap-2 border-0 p-0 text-sm">
              <legend className="sr-only">Included content</legend>
              <LibraryLabel className="flex items-center gap-2">
                <Checkbox
                  checked={settings.itemIds === undefined}
                  className="accent-primary"
                  onCheckedChange={(checked) =>
                    update(kind, {
                      ...settings,
                      itemIds: checked === true ? undefined : [],
                    })
                  }
                />
                Auto-include all items
              </LibraryLabel>
              {excluded.length > 0 && <p className="font-medium">Excluded items</p>}
              {excluded.map(({ id }) => (
                <div key={id}>{itemControl(id)}</div>
              ))}
            </fieldset>
          )
        }
        onDirection={(direction) => update(kind, { ...settings, direction })}
        onSelect={(renderer) =>
          update(kind, {
            ...settings,
            direction:
              renderer && ["cards", "gallery", "list"].includes(sectionRendererViews[renderer])
                ? settings.direction
                : undefined,
            renderer,
          } as PortfolioSectionSettings[typeof kind])
        }
        profile={profile}
        renderItemControl={itemControl}
        section={section}
        selectedRenderer={settings.renderer}
        settings={settings}
      />
      <Button
        className="justify-self-start"
        onClick={() => {
          const next = { ...profile.sectionSettings };
          delete next[kind];
          onChange({ ...profile, sectionSettings: next });
        }}
        size="sm"
        type="button"
        variant="outline"
      >
        Reset {sectionRegistry[kind].name} to default
      </Button>
    </fieldset>
  );
}

export function SectionSettingsEditor({
  profile,
  onChange,
  initialSection,
}: SectionSettingsEditorOptions & { initialSection?: PortfolioSectionId }) {
  const Surface = initialSection ? "details" : "section";
  return (
    <Card asChild interaction="static" layout="plain">
      <Surface
        className={
          initialSection
            ? sectionSettingsEditorStyles.inlinePanel
            : sectionSettingsEditorStyles.element1
        }
        key={initialSection}
        open={initialSection ? true : undefined}
      >
        {initialSection && (
          <summary className={sectionSettingsEditorStyles.inlineSummary}>
            Section visibility and layout
          </summary>
        )}
        {!initialSection && <h2>Section display settings</h2>}
        {!initialSection && (
          <p>Choose a section to preview its portfolio layout. Your PDF has separate settings.</p>
        )}
        <LibraryPicker
          className="[&_.section-catalog-preview]:h-[100px] [&_.section-catalog-preview]:w-[160px] [&_.section-catalog-preview]:origin-top-left [&_.section-catalog-preview]:scale-[0.4]"
          initialSelection={initialSection}
          items={getPortfolioSections(profile).map((section) => {
            const kind = section.kind;
            return {
              content: (
                <SectionSettingsPanel
                  key={kind}
                  onChange={onChange}
                  profile={profile}
                  section={section}
                />
              ),
              id: kind,
              previewLabel: `${sectionRegistry[kind].name} section settings`,
              thumbnail: (
                <SectionCatalogPreview
                  type={
                    kind === "about"
                      ? "about-me"
                      : kind === "projects"
                        ? "portfolio-projects"
                        : kind
                  }
                />
              ),
              title: sectionRegistry[kind].name,
            };
          })}
          mode="editor"
          resultsLabel="Preview sections"
        />
      </Surface>
    </Card>
  );
}
