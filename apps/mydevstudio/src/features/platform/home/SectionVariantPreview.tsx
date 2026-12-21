"use client";

import { useState } from "react";

import {
  LiveSectionPreview,
  type LiveSectionPreviewProps,
} from "@internal/pageforge/portfolio/section-catalog";
import {
  type AuthorableSectionType,
  authorableSections,
  type CustomSection,
  getSectionRenderers,
} from "@internal/types";
import { ToggleGroup, ToggleGroupItem } from "@mydevstudio/ui/toggle-group";

import { SharedPreviewThemeFrame } from "./sections/PreviewTheme";

function rendererLabel(id: string) {
  const words = id.replaceAll("-", " ");
  return words.charAt(0).toUpperCase() + words.slice(1);
}

/**
 * A live section with its supported layouts. Switching layout keeps the content, and the
 * preview wears the theme and accent chosen in the theme demo.
 */
export function SectionVariantPreview({
  exampleId,
  label,
  section,
}: Pick<LiveSectionPreviewProps, "exampleId" | "section"> & { label: string }) {
  const type = (section?.sectionType ?? exampleId) as AuthorableSectionType;
  const renderers: readonly string[] = Object.hasOwn(authorableSections, type)
    ? getSectionRenderers(type)
    : [];
  const [renderer, setRenderer] = useState<string>(section?.renderer ?? renderers[0] ?? "");
  return (
    <div className="grid min-w-0 gap-sm">
      {renderers.length > 1 && (
        <ToggleGroup
          aria-label={label}
          className="flex-wrap"
          onValueChange={(next) => next && setRenderer(next)}
          size="sm"
          type="single"
          value={renderer}
          variant="outline"
        >
          {renderers.map((id) => (
            <ToggleGroupItem className="flex-none" key={id} value={id}>
              {rendererLabel(id)}
            </ToggleGroupItem>
          ))}
        </ToggleGroup>
      )}
      <SharedPreviewThemeFrame className="home-section-frame p-md">
        <LiveSectionPreview
          embedded
          exampleId={exampleId}
          renderer={renderers.length ? (renderer as CustomSection["renderer"]) : undefined}
          section={section}
        />
      </SharedPreviewThemeFrame>
    </div>
  );
}
