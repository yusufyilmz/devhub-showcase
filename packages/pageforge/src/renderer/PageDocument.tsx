import { Fragment, type ReactElement } from "react";

import type {
  PageForgeCollectionProjection,
  PageForgeDevice,
  PageForgePageDraft,
  PageForgeSectionTheme,
} from "@internal/types/page";
import { Button } from "@mystudio/ui/button";
import { Pencil } from "@mystudio/ui/icons";
import {
  MotionBackground,
  PageRow,
  rowVisibility,
  previewSpacing as spacing,
  visibilityClasses,
} from "@mystudio/ui/sections/preview";
import { ThemeScopeProvider } from "@mystudio/ui/theme/providers";

import { type PageRenderers, renderPage, resolveBuilderTheme } from "../document/pages";
import { backgroundMedia } from "./background-media";
import { ComposedSection } from "./ComposedSection";
import type { CanvasTools } from "./canvas-layout";
import { sectionLandmarks } from "./landmarks";
import {
  PageForgePageComposition,
  type PageForgePageCompositionProps,
  PageForgePageFrame,
  PageForgeSectionView,
} from "./PageComposition";
import { PageForgeTheme } from "./PageForgeTheme";
import { scopeProps } from "./theme";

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
  /** Only the rows, in the site's theme, without the site header and footer. */
  rowsOnly?: boolean;
};
type Placement = Parameters<PageRenderers<ReactElement>["section"]>[1];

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

function hasTitle({ document }: PageForgePageDraft["sections"][number]) {
  if (document.kind === "composition")
    return document.header?.enabled !== false && !!document.header?.title;
  return document.kind === "hero" && !!document.heading;
}

// Use placement order, not storage order. Only an always-visible hero can
// replace the page title because a public page may resize without a reload.
function pageOutline(content: Props["content"]) {
  if (content.document.schemaVersion !== 2) return {};
  let hero: string | undefined;
  const sections: PageForgePageDraft["sections"] = [];
  const placements = content.document.groups.flatMap((row) =>
    row.slots.flatMap((slot) => slot.placements),
  );
  const byId = new Map(content.sections.map((section) => [section.id, section]));
  for (const placement of placements) {
    if (!placement.visible) continue;
    const section = byId.get(placement.sectionId);
    if (!section) continue;
    sections.push(section);
    if (
      !hero &&
      content.document.heading === "hero" &&
      !Object.values(placement.visibility ?? {}).includes(false) &&
      hasTitle(section)
    )
      hero = section.id;
  }
  return { hero, landmarks: sectionLandmarks(sections) };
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
  rowsOnly,
  ...host
}: Props) {
  const { hero, landmarks } = pageOutline(content);
  function sectionProps({ sectionId, presentation }: Placement) {
    return {
      assetUrl,
      heroHeading: !host.embedded && sectionId === hero,
      hrefForPage: host.hrefForPage,
      language: host.settings.language,
      padding: presentation.padding && spacing[presentation.padding],
    };
  }

  function renderPlacement(placement: Placement, body: ReactElement) {
    const { sectionId, presentation } = placement;
    const visibility = visibilityClasses(device, placement.visibility);
    return (
      <ThemeScopeProvider
        {...scopeProps(presentation.theme)}
        className={
          presentation.variant === "composition"
            ? `@container/placement min-w-0 [[data-flush-row]_&]:h-full [[data-flush-row]_&]:*:h-full [[data-flush-row]_&]:*:content-center ${visibility}`
            : visibility
        }
        data-design-item={editSection || editingId ? sectionId : undefined}
        data-editing={editingId ? editingId === sectionId : undefined}
        data-selected-section={tools?.selected === sectionId || undefined}
        id={presentation.variant === "composition" ? undefined : `section-${sectionId}`}
        key={placement.id}
      >
        {editSection && (
          <Button
            aria-label="Edit section"
            onClick={() => editSection(sectionId)}
            presentation="icon"
            size="sm"
            title="Edit section"
            variant="outline"
          >
            <Pencil />
          </Button>
        )}
        {tools?.section?.(sectionId)}
        {body}
      </ThemeScopeProvider>
    );
  }
  return renderPage<ReactElement>(
    content,
    {
      group: (group, slots) => {
        const visibility = rowVisibility(group.slots.flatMap((slot) => slot.placements));
        if (device ? !visibility[device] : !Object.values(visibility).some(Boolean))
          return <Fragment key={group.id} />;
        return (
          <PageRow
            {...backgroundMedia(group, assetUrl, host.settings.language)}
            className={`${visibilityClasses(device, visibility)} ${tools?.selected === group.id ? "outline-2 outline-primary" : ""}`.trim()}
            gap={group.gap}
            id={tools?.row ? group.id : undefined}
            key={group.id}
            leftPercent={group.leftPercent}
            minHeight={group.minHeight}
            pinnedIndex={group.slots.findIndex((slot) => slot.id === group.pinSlotId)}
            scope={scopeProps(group.theme)}
            slots={slots}
            surface={group.surface}
            tools={tools?.row?.(group)}
            width={group.width}
          />
        );
      },
      legacy: (section, placement) => {
        const { variant } = placement.presentation;
        if (variant === "composition") throw new Error("Missing legacy variant");
        return renderPlacement(
          placement,
          <PageForgeSectionView
            {...sectionProps(placement)}
            placement={{
              ...placement,
              presentation: { ...placement.presentation, variant },
              region: "main",
            }}
            section={section.document}
          />,
        );
      },
      original: (original) => (
        <PageForgePageComposition {...host} assetUrl={assetUrl} content={original}>
          {children}
        </PageForgePageComposition>
      ),
      page: (document, groups) => {
        const { backgroundUrl, backgroundMotion } = backgroundMedia(
          document,
          assetUrl,
          host.settings.language,
        );
        const body = (
          <ThemeScopeProvider
            {...scopeProps(resolveBuilderTheme(siteTheme, document.theme))}
            className="relative isolate grid min-w-0 gap-xl bg-background text-foreground"
          >
            {backgroundUrl &&
              (backgroundMotion ? (
                <MotionBackground
                  key={backgroundUrl}
                  kind="video"
                  still={backgroundUrl}
                  {...backgroundMotion}
                />
              ) : (
                <div
                  aria-hidden
                  className="pointer-events-none absolute inset-0 -z-1 bg-cover bg-center opacity-25"
                  style={{ backgroundImage: `url("${backgroundUrl}")` }}
                />
              ))}
            {groups}
          </ThemeScopeProvider>
        );
        if (rowsOnly)
          return (
            <PageForgeTheme
              appearance={host.settings.appearance}
              className="@container min-w-0"
              lang={host.settings.language}
              theme={host.settings.theme}
            >
              {body}
            </PageForgeTheme>
          );
        return (
          <PageForgePageFrame
            {...host}
            grouped={{
              body,
              header: document.header,
              heroHeading: !!hero,
            }}
            title={document.title}
          >
            {children}
          </PageForgePageFrame>
        );
      },
      section: (section, placement) =>
        renderPlacement(
          placement,
          <ComposedSection
            {...sectionProps(placement)}
            allowEmailDraft={allowEmailDraft && !tools && !editSection}
            collections={collections}
            device={device}
            landmarks={landmarks}
            section={section}
            tools={editingId === section.id ? tools?.blocks : undefined}
            width={placement.presentation.width}
          />,
        ),
      slot: (slot, items) => (
        <ThemeScopeProvider
          {...scopeProps(slot.theme)}
          className="grid min-w-0 content-start gap-(--track-gap) [[data-flush-row]_&]:has-[>:only-child]:content-stretch"
          data-selected-slot={tools?.selected === slot.id || undefined}
          key={slot.id}
        >
          {items}
        </ThemeScopeProvider>
      ),
    },
    { device, resources: { assets, pages: Object.keys(host.navigationLabels) } },
  );
}
