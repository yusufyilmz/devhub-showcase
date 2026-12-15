"use client";

import { useEffect, useRef, useState } from "react";

import type { PageForgeAsset } from "@shared/types/page";
import { type PageForgeSectionDraft, pageForgeSectionDraftSchema } from "@shared/types/page";
import { Button } from "@shared/ui/button";
import { CatalogPicker } from "@shared/ui/catalog-picker";
import { ArrowLeft, ChevronRight, Images, Plus } from "@shared/ui/icons";

import { createSectionCatalog } from "../../sections/catalog";
import { ComposedSection } from "../preview/ComposedSection";
import { VisualPicker } from "./DesignFields";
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
  if (!selected)
    return (
      <CatalogPicker
        className="border-0 bg-transparent p-0"
        filterLabel="Find a section"
        onQueryChange={filter}
        query={query}
        resultsLabel="Sections"
        state={matches.length ? "results" : "empty"}
        viewport="compact"
      >
        {matches.map((item) => (
          <div data-catalog-row="" key={item.kind}>
            <div aria-hidden="true" data-thumbnail="">
              {item.draft ? preview(item.draft) : <Images />}
            </div>
            <Button aria-label={item.kind} onClick={() => select(item)} variant="outline">
              <span className="grid min-w-0 text-left">
                <strong>{item.kind}</strong>
                <span className="truncate text-xs text-muted-foreground">{item.subtitle}</span>
              </span>
              <ChevronRight />
            </Button>
          </div>
        ))}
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
            <VisualPicker
              choose={(layout) => {
                const next = structuredClone(draft);
                const target = next.document.content.find((node) => node.id === group.id);
                if (target?.kind === "group") target.layout = layout;
                select({ ...selected, draft: next });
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
