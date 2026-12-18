import { Fragment, type ReactElement } from "react";

import type {
  PageForgeCollectionProjection,
  PageForgeDevice,
  PageForgePageDraft,
  PageForgeSectionNode,
  PageForgeSectionTheme,
} from "@shared/types/page";
import { Button } from "@shared/ui/button";
import { Pencil } from "@shared/ui/icons";
import { ThemeScope } from "@shared/ui/theme-scope";

import { renderPage, resolveBuilderTheme } from "../../pages";
import {
  PageForgePageComposition,
  type PageForgePageCompositionProps,
  PageForgePageFrame,
  PageForgeSectionView,
} from "../original";
import { ComposedSection, scopeProps } from "./ComposedSection";
import { type CanvasTools, splitStyle } from "./canvas-layout";
import { rowVisibility, visibilityClasses } from "./visibility";

type Props = Omit<PageForgePageCompositionProps, "content" | "assetUrl"> & {
  content: PageForgePageCompositionProps["content"] | PageForgePageDraft;
  assetUrl: (id: string) => string;
  assets: readonly string[];
  /** Only entries the current viewer may read on this page. */
  collections?: readonly PageForgeCollectionProjection[];
  device?: PageForgeDevice;
  ownerPreview?: boolean;
  allowEmailDraft?: boolean;
  editingId?: string;
  tools?: CanvasTools;
  editSection?: (key: string) => void;
  siteTheme?: PageForgeSectionTheme;
};
const gaps = {
  none: "0",
  normal: "var(--spacing-lg)",
  roomy: "var(--spacing-2xl)",
  tight: "var(--spacing-s)",
};

/** Render only after resolving resources against the host's own page and image lists. */
export function PageDocument({ ownerPreview, allowEmailDraft, ...props }: Props) {
  try {
    return renderDocument({ ...props, allowEmailDraft: !ownerPreview && allowEmailDraft });
  } catch (error) {
    if (!ownerPreview || !(error instanceof RangeError) || !error.message.startsWith("Ineligible"))
      throw error;
    return (
      <p className="p-md" role="alert">
        Unavailable image or link. Replace it or remove the affected section in Page design.
      </p>
    );
  }
}

// Number repeated landmarks in reading order without changing a copied heading or its links.
function landmarkNumbers(content: Props["content"]) {
  const numbers = new Map<string, number>();
  if (content.document.schemaVersion !== 2) return numbers;
  const counts = new Map<string, number>();
  function visit(key: string, id: string) {
    const occurrence = (counts.get(key) ?? 0) + 1;
    counts.set(key, occurrence);
    if (occurrence > 1) numbers.set(id, occurrence);
  }
  function block(node: PageForgeSectionNode) {
    if (node.enabled === false) return;
    if (node.kind === "group") node.children.forEach(block);
    else if (node.kind === "gallery" || node.kind === "faq") visit(node.kind, node.id);
  }
  for (const row of content.document.groups)
    for (const slot of row.slots)
      for (const placement of slot.placements) {
        if (!placement.visible) continue;
        const doc = content.sections.find((item) => item.id === placement.sectionId)?.document;
        if (doc?.kind !== "composition") continue;
        const title = doc.header?.title;
        if (title && doc.header?.enabled !== false) visit(`title:${title}`, placement.sectionId);
        doc.content.forEach(block);
      }
  return numbers;
}

function renderDocument({
  allowEmailDraft,
  content,
  assetUrl,
  assets,
  children,
  collections,
  device,
  siteTheme,
  editingId,
  editSection,
  tools,
  ...host
}: Props) {
  const landmarks = landmarkNumbers(content);
  return renderPage<ReactElement>(
    content,
    {
      group: (group, slots) => {
        const visibility = rowVisibility(group.slots.flatMap((slot) => slot.placements));
        if (device ? !visibility[device] : !Object.values(visibility).some(Boolean))
          return <Fragment key={group.id} />;
        const percent = group.leftPercent ?? 50;
        const style = {
          ...splitStyle(percent, gaps[group.gap ?? "normal"]),
          backgroundColor:
            group.surface === "muted"
              ? "var(--muted)"
              : group.surface === "tinted"
                ? "color-mix(in srgb, var(--primary) 10%, var(--background))"
                : undefined,
          backgroundImage: group.backgroundAssetId
            ? `url("${assetUrl(group.backgroundAssetId)}")`
            : undefined,
          minHeight: group.minHeight,
        };
        return (
          <ThemeScope
            {...scopeProps(group.theme)}
            className={`grid min-w-0 bg-cover ${visibilityClasses(device, visibility)} ${slots.length === 2 ? "@min-[48rem]:grid-cols-(--columns)" : ""} ${group.width === "reading" ? "mx-auto w-full max-w-prose" : ""}`}
            data-row={tools?.row ? group.id : undefined}
            key={group.id}
            style={style}
          >
            {slots.map((slot, i) =>
              group.slots[i]?.id === group.pinSlotId ? (
                <div className="min-w-0" key={slot.key}>
                  <div className="@min-[48rem]:sticky @min-[48rem]:top-(--spacing-xl)">{slot}</div>
                </div>
              ) : (
                slot
              ),
            )}
            {tools?.row?.(group)}
          </ThemeScope>
        );
      },
      legacy: (section, placement) => {
        const { variant } = placement.presentation;
        if (variant === "composition") throw new Error("Missing legacy variant");
        return (
          <ThemeScope
            className={visibilityClasses(device, placement.visibility)}
            data-design-item={editSection || editingId ? section.id : undefined}
            data-editing={editingId ? editingId === section.id : undefined}
            key={placement.id}
            {...scopeProps(placement.presentation.theme)}
          >
            {editSection && (
              <Button
                aria-label="Edit section"
                onClick={() => editSection(section.id)}
                presentation="icon"
                size="sm"
                title="Edit section"
                variant="outline"
              >
                <Pencil />
              </Button>
            )}
            {tools?.section?.(section.id)}
            <PageForgeSectionView
              assetUrl={assetUrl}
              hrefForPage={host.hrefForPage}
              language={host.settings.language}
              placement={{
                ...placement,
                presentation: { ...placement.presentation, variant },
                region: "main",
              }}
              section={section.document}
            />
          </ThemeScope>
        );
      },
      original: (original) => (
        <PageForgePageComposition {...host} assetUrl={assetUrl} content={original}>
          {children}
        </PageForgePageComposition>
      ),
      page: (document, groups) => (
        <PageForgePageFrame {...host} title={document.title}>
          <ThemeScope
            {...scopeProps(resolveBuilderTheme(siteTheme, document.theme))}
            className="grid gap-xl bg-background text-foreground"
          >
            {groups}
          </ThemeScope>
          {children}
        </PageForgePageFrame>
      ),
      section: (section, placement) => (
        <ThemeScope
          {...scopeProps(placement.presentation.theme)}
          className={`@container/placement min-w-0 ${visibilityClasses(device, placement.visibility)}`}
          data-design-item={editSection || editingId ? section.id : undefined}
          data-editing={editingId ? editingId === section.id : undefined}
          key={placement.id}
        >
          {editSection && (
            <Button
              aria-label="Edit section"
              onClick={() => editSection(section.id)}
              presentation="icon"
              size="sm"
              title="Edit section"
              variant="outline"
            >
              <Pencil />
            </Button>
          )}
          {tools?.section?.(section.id)}
          <ComposedSection
            allowEmailDraft={allowEmailDraft && !tools && !editSection}
            assetUrl={assetUrl}
            collections={collections}
            device={device}
            hrefForPage={host.hrefForPage}
            landmarks={landmarks}
            language={host.settings.language}
            padding={placement.presentation.padding && gaps[placement.presentation.padding]}
            section={section}
            tools={editingId === section.id ? tools?.blocks : undefined}
            width={placement.presentation.width}
          />
        </ThemeScope>
      ),
      slot: (slot, items) => (
        <ThemeScope
          {...scopeProps(slot.theme)}
          className="grid min-w-0 content-start gap-lg"
          key={slot.id}
        >
          {items}
        </ThemeScope>
      ),
    },
    { device, resources: { assets, pages: Object.keys(host.navigationLabels) } },
  );
}
