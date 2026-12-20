"use client";

import { useEffect, useRef, useState } from "react";

import type {
  PageForgeAsset,
  PageForgeDraft,
  PageForgePlacement,
  PageForgeSettings,
} from "@internal/types";
import { layoutSupportsRegion, pageRegionIds } from "@internal/types";
import { Button } from "@mydevstudio/ui/button";
import {
  type PreviewAppearance,
  type PreviewDevice,
  PreviewToolbar,
} from "@mydevstudio/ui/preview-toolbar";
import { SelectField, SelectItem } from "@mydevstudio/ui/select";
import { Switch } from "@mydevstudio/ui/switch";

import { pageForgeSectionPresets as starters } from "../../templates/templates";
import type { GalleryActions } from "./GalleryImagesEditor";
import { PageForgeLayoutPicker } from "./layout-picker/LayoutPicker";
import { PageForgePageComposition } from "./page-composition/PageComposition";
import { useSystemPageForgeTheme } from "./page-theme/PageForgeTheme";
export type OriginalLinks = GalleryActions & {
  site: string;
  design: string;
  assistant: (placementId: string) => string;
  preview: (pageId: string) => string;
};

import type { ApproveImageAction } from "./GalleryImagesEditor";
import { PageInspector } from "./PageInspector";
import { type LoadDraftAction, type SaveDraftAction, usePageDraft } from "./use-page-draft";

function newIds() {
  return { placementId: crypto.randomUUID(), sectionId: crypto.randomUUID() };
}

export function OriginalPageBuilder({
  designAvailable,
  approveImage,
  assets = [],
  initial,
  loadAction,
  settings,
  saveAction,
  links,
  pageId,
  pages,
}: {
  designAvailable?: boolean;
  approveImage?: ApproveImageAction;
  assets?: PageForgeAsset[];
  initial: PageForgeDraft;
  loadAction: LoadDraftAction;
  saveAction: SaveDraftAction;
  settings: PageForgeSettings;
  links: OriginalLinks;
  pageId: string;
  pages: { id: string; title: string }[];
}) {
  const editor = usePageDraft(initial, loadAction, saveAction);
  const [selected, setSelected] = useState<string>(initial.document.placements[0]?.id ?? "");
  const [dirty, setDirty] = useState(false);
  const [kind, setKind] = useState<keyof typeof starters>("text");
  const addButton = useRef<HTMLButtonElement>(null);
  // Avoid accepting section selections before the editor can handle Add.
  const [ready, setReady] = useState(false);
  useEffect(() => setReady(true), []);

  useEffect(() => {
    if (!editor.hasEdits && !dirty) return;
    const warn = (event: BeforeUnloadEvent) => {
      event.preventDefault();
    };
    window.addEventListener("beforeunload", warn);
    return () => window.removeEventListener("beforeunload", warn);
  }, [editor.hasEdits, dirty]);

  const { placements, layout } = editor.draft.document;
  const active = placements.find(({ id }) => id === selected);
  const section = editor.draft.sections.find(({ id }) => id === active?.sectionId)?.document;
  const locked = editor.busy || editor.retry;
  function focusAfter(id: string | undefined) {
    requestAnimationFrame(() => {
      if (id) document.getElementById(`outline-${id}`)?.focus();
      else addButton.current?.focus();
    });
  }

  function add() {
    const ids = newIds();
    if (
      editor.apply({
        ids,
        index: placements.length,
        presentation: starters[kind].presentation,
        region: kind === "hero" ? "hero" : "main",
        section:
          kind === "cta"
            ? {
                ...starters.cta.section,
                destination: { pageId: settings.homePageId ?? pageId, type: "page" },
              }
            : starters[kind].section,
        type: "add",
      })
    ) {
      setSelected(ids.placementId);
      focusAfter(ids.placementId);
    }
  }

  function duplicate(placement: PageForgePlacement, index: number) {
    const ids = newIds();
    if (editor.apply({ ids, index: index + 1, placementId: placement.id, type: "duplicate" })) {
      setSelected(ids.placementId);
      focusAfter(ids.placementId);
    }
  }

  function remove(placement: PageForgePlacement, index: number) {
    if (editor.apply({ placementId: placement.id, type: "remove" })) {
      const nearby = placements[index + 1]?.id ?? placements[index - 1]?.id;
      if (selected === placement.id) setSelected(nearby ?? "");
      focusAfter(nearby);
    }
  }

  function move(placement: PageForgePlacement, index: number, region = placement.region) {
    if (editor.apply({ index, placementId: placement.id, region, type: "move" }))
      focusAfter(placement.id);
  }

  return (
    <main
      className="mx-auto grid w-full max-w-7xl gap-lg px-md py-xl"
      id="admin-content"
      tabIndex={-1}
    >
      <div className="flex flex-wrap items-start justify-between gap-sm">
        <div>
          <Button href={links.site} variant="link">
            Site settings
          </Button>
          <h1 className="text-3xl font-semibold tracking-tight">
            Edit {editor.draft.document.title}
          </h1>
        </div>
        <div className="flex flex-wrap gap-sm">
          {designAvailable && !editor.hasEdits && !dirty && !locked && (
            <Button href={links.design} variant="outline">
              Page design
            </Button>
          )}
          {active && !editor.hasEdits && !dirty && !locked && (
            <Button href={links.assistant(active.id)} variant="outline">
              Revise selected section with AI
            </Button>
          )}
          <Button href={links.preview(pageId)} rel="noopener" target="_blank" variant="outline">
            Open saved preview
          </Button>
          <Button
            disabled={editor.busy || editor.conflict || !editor.hasEdits}
            onClick={editor.save}
          >
            {editor.retry ? "Retry save" : dirty ? "Save applied changes" : "Save page"}
          </Button>
        </div>
      </div>
      <p className="text-sm" role="status">
        Revision {editor.draft.revision}
        {editor.message && ` · ${editor.message}`}
      </p>
      {editor.conflict && (
        <div>
          <Button disabled={locked || dirty} onClick={editor.reapply} variant="outline">
            Reapply my edits
          </Button>
        </div>
      )}
      {dirty && (
        <p className="text-sm">
          Apply the inspector changes to include them in the next save. Saving now saves only the
          applied changes.
        </p>
      )}
      <div className="grid min-w-0 gap-lg lg:grid-cols-[minmax(17rem,1fr)_minmax(0,2fr)]">
        <div className="grid content-start gap-md rounded-xl border border-border bg-card p-md">
          <fieldset className="grid gap-sm" disabled={!ready || locked || dirty}>
            <legend className="text-lg font-semibold">Section outline</legend>
            <PageForgeLayoutPicker document={editor.draft.document} onChange={editor.apply} />
            <p className="text-sm text-muted-foreground">
              Use Up and Down to reorder sections, or switch a section off to hide it.
            </p>
            <ol className="grid gap-sm">
              {placements.map((placement, index) => {
                const item = editor.draft.sections.find(
                  ({ id }) => id === placement.sectionId,
                )?.document;
                const name =
                  item?.heading || (item?.kind === "cta" ? item.label : item?.kind) || "Section";
                return (
                  <li
                    className="grid min-w-0 gap-xs rounded-lg border border-border p-xs"
                    key={placement.id}
                  >
                    <div className="flex min-w-0 items-center gap-xs">
                      <Button
                        aria-pressed={selected === placement.id}
                        className="h-auto min-w-0 flex-1 justify-start whitespace-normal wrap-break-word py-xs"
                        id={`outline-${placement.id}`}
                        onClick={() => setSelected(placement.id)}
                        variant="outline"
                      >
                        {name}
                      </Button>
                      <Switch
                        aria-label={`Show ${name}`}
                        checked={placement.visible}
                        disabled={!item || locked || dirty}
                        onCheckedChange={(visible) => {
                          if (item)
                            editor.apply({
                              placementId: placement.id,
                              section: item,
                              type: "edit",
                              visible,
                            });
                        }}
                      />
                    </div>
                    <div className="flex flex-wrap gap-xs">
                      <Button
                        aria-label={`Move ${name} up`}
                        disabled={index === 0}
                        onClick={() => move(placement, index - 1)}
                        size="sm"
                        variant="ghost"
                      >
                        Up
                      </Button>
                      <Button
                        aria-label={`Move ${name} down`}
                        disabled={index === placements.length - 1}
                        onClick={() => move(placement, index + 1)}
                        size="sm"
                        variant="ghost"
                      >
                        Down
                      </Button>
                      <Button
                        aria-label={`Duplicate ${name}`}
                        onClick={() => duplicate(placement, index)}
                        size="sm"
                        variant="ghost"
                      >
                        Duplicate
                      </Button>
                      <Button
                        aria-label={`Remove ${name}`}
                        onClick={() => remove(placement, index)}
                        size="sm"
                        variant="ghost"
                      >
                        Remove
                      </Button>
                    </div>
                    <SelectField
                      aria-label={`Region for ${name}`}
                      onValueChange={(choice) => {
                        const region = pageRegionIds.find((id) => id === choice);
                        if (region) move(placement, index, region);
                      }}
                      value={placement.region}
                    >
                      {pageRegionIds
                        .filter((region) => layoutSupportsRegion(layout, region))
                        .map((region) => (
                          <SelectItem key={region} value={region}>
                            {region}
                          </SelectItem>
                        ))}
                    </SelectField>
                  </li>
                );
              })}
            </ol>
            <div className="flex flex-wrap gap-xs">
              <SelectField
                aria-label="Section type"
                className="min-w-24 flex-1"
                onValueChange={(choice) => {
                  const value = choice;
                  if (
                    value === "text" ||
                    value === "hero" ||
                    value === "cta" ||
                    value === "list" ||
                    value === "gallery"
                  )
                    setKind(value);
                }}
                value={kind}
              >
                <SelectItem value="text">Text</SelectItem>
                <SelectItem value="hero">Hero</SelectItem>
                <SelectItem value="cta">Call to action</SelectItem>
                <SelectItem value="list">List (features, pricing, links…)</SelectItem>
                <SelectItem value="gallery">Image gallery</SelectItem>
              </SelectField>
              <Button onClick={add} ref={addButton} variant="outline">
                Add section
              </Button>
            </div>
          </fieldset>
          {active && section && (
            <PageInspector
              approveImage={approveImage}
              assets={assets}
              disabled={locked}
              key={active.id}
              links={links}
              onApply={(next, presentation) =>
                editor.apply({ placementId: active.id, presentation, section: next, type: "edit" })
              }
              onDirtyChange={setDirty}
              pages={pages.map(({ id, title }) => ({ id, label: title }))}
              placement={active}
              section={section}
            />
          )}
        </div>
        <PageBuilderCanvas
          content={editor.draft}
          links={links}
          pageId={pageId}
          pages={pages}
          settings={settings}
        />
      </div>
    </main>
  );
}

function PageBuilderCanvas({
  content,
  pageId,
  pages,
  settings,
  links,
}: {
  content: PageForgeDraft;
  pageId: string;
  pages: { id: string; title: string }[];
  settings: PageForgeSettings;
  links: OriginalLinks;
}) {
  const [device, setDevice] = useState<PreviewDevice>("desktop");
  const [previewAppearance, setPreviewAppearance] = useState<PreviewAppearance | null>(null);
  const systemTheme = useSystemPageForgeTheme();
  const websiteAppearance =
    previewAppearance ?? (settings.theme === "system" ? systemTheme : settings.theme);
  const labels = Object.fromEntries(pages.map(({ id, title }) => [id, title]));
  const hrefForPage = (id: string) => (labels[id] ? links.preview(id) : undefined);

  return (
    <section aria-label="Page canvas" className="grid min-w-0 content-start gap-sm">
      <PreviewToolbar
        appearance={websiteAppearance}
        device={device}
        onAppearanceChange={setPreviewAppearance}
        onDeviceChange={setDevice}
      />
      <div
        className={
          device === "phone"
            ? "mx-auto w-full max-w-[320px] overflow-clip rounded-xl border border-border"
            : "w-full overflow-clip rounded-xl border border-border"
        }
      >
        <PageForgePageComposition
          assetUrl={(id) => links.assetUrl(id)}
          content={content}
          embedded
          hrefForPage={hrefForPage}
          mediaPlaceholders
          navigationLabels={labels}
          pageId={pageId}
          settings={previewAppearance ? { ...settings, theme: previewAppearance } : settings}
        />
      </div>
    </section>
  );
}
