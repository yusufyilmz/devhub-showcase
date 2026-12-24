"use client";

import { useEffect, useId, useRef, useState } from "react";

import { useMessages } from "@internal/config/i18n/react";
import type { PageForgeAsset } from "@internal/types/page";
import { type PageForgeSectionDraft, pageForgeSectionDraftSchema } from "@internal/types/page";
import { Button } from "@mystudio/ui/button";
import { CatalogPicker } from "@mystudio/ui/catalog-picker";
import { ArrowLeft, ChevronRight, Images, Plus } from "@mystudio/ui/icons";

import { createSectionCatalog } from "../../catalog/sections/catalog";
import { applySectionCommands } from "../../document/sections/commands";
import { ComposedSection } from "../../renderer/ComposedSection";
import { VisualPicker } from "../shared/DesignFields";
import { SectionImport } from "./SectionImport";
import { ServiceLayoutFields } from "./ServiceLayoutFields";

const pageSize = 10;

export type CatalogProps = {
  destination?: PageForgeSectionDraft;
  below?: boolean;
  onAdd: (draft: PageForgeSectionDraft) => void;
};
export function SectionCatalog({
  assets,
  assetUrl,
  destination,
  below,
  onAdd,
}: CatalogProps & {
  assets: PageForgeAsset[];
  assetUrl: (id: string) => string;
}) {
  const [entries] = useState(() => createSectionCatalog(assets, !!destination));
  const subtitle = useId();
  const [limit, setLimit] = useState(pageSize);
  const { sectionImport, sectionLayouts: labels } = useMessages().studio;
  const [importing, setImporting] = useState(false);
  const [query, filter] = useState("");
  const [selected, select] = useState<(typeof entries)[number]>();
  const back = useRef<HTMLButtonElement>(null);
  const showingPreview = !!selected;
  useEffect(() => {
    if (showingPreview) back.current?.focus();
  }, [showingPreview]);
  const matches = entries.filter((item) =>
    `${item.kind} ${item.subtitle}`.toLowerCase().includes(query.trim().toLowerCase()),
  );

  function preview(section: PageForgeSectionDraft) {
    return (
      <div aria-hidden="true" data-sample="" inert>
        <ComposedSection
          assetUrl={assetUrl}
          hrefForPage={() => undefined}
          section={section}
          width="contained"
        />
      </div>
    );
  }
  const canImport = !destination && !below;
  if (canImport && importing)
    return (
      <SectionImport
        assets={assets}
        onAdd={onAdd}
        onCancel={() => setImporting(false)}
        preview={preview}
      />
    );
  if (!selected)
    return (
      <CatalogPicker
        className="border-0 bg-transparent p-0"
        filterLabel="Find a section"
        heading={
          canImport && (
            <Button onClick={() => setImporting(true)} type="button" variant="outline">
              {sectionImport.open}
            </Button>
          )
        }
        onQueryChange={(value) => {
          filter(value);
          setLimit(pageSize);
        }}
        query={query}
        resultsLabel="Sections"
        state={matches.length ? "results" : "empty"}
        viewport="compact"
      >
        {matches.slice(0, limit).map((item, index) => (
          <div data-catalog-row="" key={item.kind}>
            <div aria-hidden="true" data-thumbnail="">
              {item.draft ? preview(item.draft) : <Images />}
            </div>
            <Button
              aria-describedby={`${subtitle}-${index}`}
              onClick={() => select(item)}
              variant="outline"
            >
              <span className="grid min-w-0 text-left">
                <strong className="truncate">{item.kind}</strong>
                <span
                  aria-hidden="true"
                  className="truncate text-xs text-muted-foreground"
                  id={`${subtitle}-${index}`}
                >
                  {item.subtitle}
                </span>
              </span>
              <ChevronRight />
            </Button>
          </div>
        ))}
        {matches.length > limit && (
          <Button onClick={() => setLimit(limit + pageSize)} type="button" variant="outline">
            {labels.more}
          </Button>
        )}
      </CatalogPicker>
    );
  const { draft, kind } = selected;
  const group = draft?.document.content.find((node) => node.kind === "group");
  const fits =
    !destination ||
    !draft ||
    pageForgeSectionDraftSchema.safeParse({
      ...destination,
      document: {
        ...destination.document,
        content: [...destination.document.content, ...draft.document.content],
      },
    }).success;
  return (
    <>
      <Button onClick={() => select(undefined)} ref={back} variant="ghost">
        <ArrowLeft /> Back to catalog
      </Button>
      <h3 className="font-semibold">{kind}</h3>
      {draft ? (
        <>
          {below && (
            <p>
              This section has a fixed layout. Keep your edits and add a new section below this row.
            </p>
          )}
          <div data-catalog-preview="">{preview(draft)}</div>
          {group && (
            <ServiceLayoutFields
              group={group}
              onChange={(collection) =>
                select({
                  ...selected,
                  draft: applySectionCommands(draft, [
                    collection
                      ? {
                          id: group.id,
                          settings: { collection, layout: group.layout },
                          type: "layout",
                        }
                      : { field: "collection", id: group.id, type: "reset-node" },
                  ]),
                })
              }
            />
          )}
          {group && !group.collection && (
            <VisualPicker
              choose={(layout) => {
                select({
                  ...selected,
                  draft: applySectionCommands(draft, [
                    { id: group.id, settings: { layout }, type: "layout" },
                  ]),
                });
              }}
              name="Layout"
              options={["grid", "stack", "row", "split"] as const}
              value={group.layout}
            />
          )}
          {!fits && (
            <p role="status">
              There isn’t enough room in this section. Remove some blocks or add a new section.
            </p>
          )}
          <Button disabled={!fits} onClick={() => onAdd(draft)}>
            <Plus />
            Add {kind} {destination ? "blocks" : below ? "below" : "section"}
          </Button>
        </>
      ) : (
        <p role="status">Upload an image in Site Builder → Images to use {kind}.</p>
      )}
    </>
  );
}
