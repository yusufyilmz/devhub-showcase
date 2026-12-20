import { Fragment, type ReactElement } from "react";

import type {
  PageForgeCollectionProjection,
  PageForgeDevice,
  PageForgePageDraft,
  PageForgeSectionTheme,
} from "@internal/types/page";
import { Button } from "@mydevstudio/ui/button";
import { cn } from "@mydevstudio/ui/cn";
import { Pencil } from "@mydevstudio/ui/icons";
import { ThemeScope } from "@mydevstudio/ui/theme-scope";

import { renderPage, resolveBuilderTheme } from "../../pages";
import {
  PageForgePageComposition,
  type PageForgePageCompositionProps,
  PageForgePageFrame,
  PageForgeSectionView,
} from "../original";
import { shellWidth } from "../original/page-composition/PageComposition";
import { ComposedSection, scopeProps } from "./ComposedSection";
import { type CanvasTools, splitStyle } from "./canvas-layout";
import { sectionLandmarks } from "./landmarks";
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
// An explicit choice stays fixed when the page density changes. A missing
// choice follows the nearest ThemeScope, including a row-specific density.
const spacing = {
  none: "0",
  normal: "calc(6 * var(--spacing))",
  roomy: "calc(12 * var(--spacing))",
  tight: "calc(2 * var(--spacing))",
};
type Group = PageForgePageDraft["document"]["groups"][number];
const tint = "color-mix(in srgb, var(--primary) 10%, var(--background))";
function rowBackground({ surface, backgroundAssetId }: Group, assetUrl: Props["assetUrl"]) {
  const backgroundColor =
    surface === "muted" ? "var(--muted)" : surface === "tinted" ? tint : undefined;
  const layers: string[] = [];
  // Keep the approved image visible through the authored surface.
  const paint = (color: string) =>
    backgroundAssetId ? `color-mix(in srgb, ${color} 76%, transparent)` : color;
  if (surface === "gradient")
    layers.push(
      `linear-gradient(135deg, ${paint(tint)}, ${paint("var(--background)")} 58%, ${paint("var(--muted)")})`,
    );
  else if (backgroundAssetId && backgroundColor)
    layers.push(`linear-gradient(${paint(backgroundColor)}, ${paint(backgroundColor)})`);
  if (backgroundAssetId) layers.push(`url("${assetUrl(backgroundAssetId)}")`);
  return { backgroundColor, backgroundImage: layers.join(", ") || undefined };
}

function rowStyle(group: Group, assetUrl: Props["assetUrl"]) {
  const { gap, leftPercent, minHeight } = group;
  return {
    ...splitStyle(leftPercent ?? 50, gap ? spacing[gap] : "var(--spacing-lg)"),
    ...rowBackground(group, assetUrl),
    minHeight: minHeight === "half" ? "50svh" : minHeight === "full" ? "100svh" : minHeight,
  };
}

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
  ...host
}: Props) {
  const { hero, landmarks } = pageOutline(content);
  return renderPage<ReactElement>(
    content,
    {
      group: (group, slots) => {
        const visibility = rowVisibility(group.slots.flatMap((slot) => slot.placements));
        if (device ? !visibility[device] : !Object.values(visibility).some(Boolean))
          return <Fragment key={group.id} />;
        return (
          <div
            className={cn(
              "min-w-0",
              group.width !== "bleed" && shellWidth,
              visibilityClasses(device, visibility),
            )}
            key={group.id}
          >
            <ThemeScope
              {...scopeProps(group.theme)}
              className={cn(
                "grid min-w-0 bg-cover bg-center",
                slots.length === 2 && "@min-[48rem]:grid-cols-(--columns)",
                group.width === "reading" && "mx-auto w-full max-w-prose",
                group.minHeight && slots.length === 1 && "content-center",
              )}
              data-page-width={group.width ?? "contained"}
              data-row={tools?.row ? group.id : undefined}
              style={rowStyle(group, assetUrl)}
            >
              {slots.map((slot, i) =>
                group.slots[i]?.id === group.pinSlotId ? (
                  <div className="min-w-0" key={slot.key}>
                    <div className="@min-[48rem]:sticky @min-[48rem]:top-(--spacing-xl)">
                      {slot}
                    </div>
                  </div>
                ) : (
                  slot
                ),
              )}
              {tools?.row?.(group)}
            </ThemeScope>
          </div>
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
              heroHeading={!host.embedded && section.id === hero}
              hrefForPage={host.hrefForPage}
              language={host.settings.language}
              padding={placement.presentation.padding && spacing[placement.presentation.padding]}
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
        <PageForgePageFrame
          {...host}
          grouped={{
            body: (
              <ThemeScope
                {...scopeProps(resolveBuilderTheme(siteTheme, document.theme))}
                className="grid min-w-0 gap-xl bg-background text-foreground"
              >
                {groups}
              </ThemeScope>
            ),
            header: document.header,
            heroHeading: !!hero,
          }}
          title={document.title}
        >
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
            heroHeading={!host.embedded && section.id === hero}
            hrefForPage={host.hrefForPage}
            landmarks={landmarks}
            language={host.settings.language}
            padding={placement.presentation.padding && spacing[placement.presentation.padding]}
            section={section}
            tools={editingId === section.id ? tools?.blocks : undefined}
            width={placement.presentation.width}
          />
        </ThemeScope>
      ),
      slot: (slot, items) => (
        <ThemeScope
          {...scopeProps(slot.theme)}
          className="grid min-w-0 content-start gap-(--track-gap)"
          key={slot.id}
        >
          {items}
        </ThemeScope>
      ),
    },
    { device, resources: { assets, pages: Object.keys(host.navigationLabels) } },
  );
}
