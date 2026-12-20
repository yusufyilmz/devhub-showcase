"use client";

import { useState } from "react";

import {
  type AuthorableSectionType,
  authorableSections,
  getSectionLayouts,
  type SectionOptions,
} from "@internal/types";
import { Button } from "@mydevstudio/ui/button";
import { SectionCatalog as Catalog } from "@mydevstudio/ui/portfolio/catalog";

import { LiveSectionPreview, type LiveSectionPreviewProps } from "./LiveSectionPreview";
import { sectionExamples } from "./preview-examples";
import { SectionCatalogPreview } from "./SectionCatalogPreview";

type CatalogAddAction = {
  disabled?: boolean;
  onAdd: (type: AuthorableSectionType, layout?: SectionOptions["layout"]) => void;
};

export function SectionCatalog({
  addAction,
  assetUrl,
}: Pick<LiveSectionPreviewProps, "assetUrl"> & { addAction?: CatalogAddAction } = {}) {
  return (
    <Catalog
      renderPreview={(id) => (
        <CatalogExamplePreview addAction={addAction} assetUrl={assetUrl} exampleId={id} />
      )}
      renderThumbnail={(id) => <SectionCatalogPreview type={id} />}
      sections={sectionExamples}
    />
  );
}

function CatalogExamplePreview({
  addAction,
  assetUrl,
  exampleId,
}: Pick<LiveSectionPreviewProps, "assetUrl" | "exampleId"> & { addAction?: CatalogAddAction }) {
  const [layout, setLayout] = useState<SectionOptions["layout"]>();
  const type = Object.hasOwn(authorableSections, exampleId)
    ? (exampleId as AuthorableSectionType)
    : undefined;
  const layouts = type ? getSectionLayouts(type) : [];
  return (
    <>
      {layouts.length > 0 && (
        <fieldset className="flex min-w-0 flex-wrap gap-xs">
          <legend className="mb-xs text-sm font-medium">Block layout</legend>
          <Button
            aria-pressed={!layout}
            onClick={() => setLayout(undefined)}
            size="sm"
            type="button"
            variant={!layout ? "secondary" : "ghost"}
          >
            Default
          </Button>
          {layouts.map(({ id, label }) => (
            <Button
              aria-pressed={layout === id}
              key={id}
              onClick={() => setLayout(id)}
              size="sm"
              type="button"
              variant={layout === id ? "secondary" : "ghost"}
            >
              {label}
            </Button>
          ))}
        </fieldset>
      )}
      {addAction &&
        (type ? (
          <div className="flex flex-wrap items-center gap-s">
            <Button
              disabled={addAction.disabled}
              onClick={() => addAction.onAdd(type, layout)}
              type="button"
            >
              Add to portfolio
            </Button>
            {addAction.disabled && (
              <p className="text-sm text-muted-foreground">
                Your draft has reached its custom section limit.
              </p>
            )}
          </div>
        ) : (
          <p className="text-sm text-muted-foreground">
            Preview only. Manage this section from its own editor.
          </p>
        ))}
      <LiveSectionPreview assetUrl={assetUrl} exampleId={exampleId} exampleLayout={layout} />
    </>
  );
}
