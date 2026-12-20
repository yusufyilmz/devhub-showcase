import type { ReactNode } from "react";

import type {
  PageForgePageContent,
  PageForgePlacement,
  PageForgeSection,
  PageForgeSettings,
} from "@internal/types";
import { getPortfolioCopy, type PageRegionId } from "@internal/types";
import type { PageForgePageDraft } from "@internal/types/page";
import {
  type CompositionContent,
  CompositionFrame,
  CompositionLayout,
  CompositionSection,
  type GalleryPhoto,
} from "@mydevstudio/ui/sections/composition";

import { PageForgeTheme } from "./PageForgeTheme";

type GalleryPhotos = readonly GalleryPhoto[];

type ResolvePage = (pageId: string) => string | undefined;

export type PageForgePageCompositionProps = {
  settings: PageForgeSettings;
  embedded?: boolean;
  content: PageForgePageContent;
  pageId: string;
  navigationLabels: Readonly<Record<string, string>>;
  hrefForPage: ResolvePage;
  assetUrl?: ResolvePage;
  /** Show empty gallery tiles in Studio previews. Never set on published pages. */
  mediaPlaceholders?: boolean;
  children?: ReactNode;
};

function sectionContent({
  section,
  assetUrl,
  hrefForPage,
  language,
  mediaPlaceholders,
  photos,
  placement,
}: SectionViewProps): CompositionContent {
  const turkish = language?.startsWith("tr");
  switch (section.kind) {
    case "cta": {
      const { destination, label } = section;
      const href = destination.type === "page" ? hrefForPage(destination.pageId) : destination.url;
      return { href, kind: section.kind, label };
    }
    case "hero":
      return {
        body: section.body,
        gallery: photos && { id: placement.id, photos },
        image: section.image && { alt: section.image.alt, src: assetUrl?.(section.image.assetId) },
        kind: section.kind,
      };
    case "gallery":
      return {
        body: section.body,
        images: section.images.flatMap(({ assetId, alt, caption }) => {
          const src = assetUrl?.(assetId);
          return src ? [{ alt, caption, id: assetId, src }] : [];
        }),
        kind: section.kind,
        labels: turkish
          ? { empty: "Fotoğrafları sayfa düzenleyicisinden ekleyin", open: "Fotoğrafı aç" }
          : undefined,
        placeholders: mediaPlaceholders,
      };
    case "list":
      return {
        body: section.body,
        items: section.items,
        kind: section.kind,
        labels: turkish ? { choose: "Başla", popular: "En popüler" } : undefined,
      };
    case "text":
      return { body: section.body, kind: section.kind, language, menu: section.menu };
  }
}

type SectionViewProps = {
  assetUrl?: ResolvePage;
  heroHeading?: boolean;
  padding?: string;
  mediaPlaceholders?: boolean;
  photos?: GalleryPhotos;
  language?: string;
  section: PageForgeSection;
  placement: PageForgePlacement;
  hrefForPage: ResolvePage;
};

export function PageForgeSectionView(props: SectionViewProps) {
  const { section, placement, heroHeading, padding } = props;
  return (
    <CompositionSection
      {...placement.presentation}
      heading={section.heading}
      heroHeading={heroHeading}
      padding={padding}
      section={sectionContent(props)}
    />
  );
}

export function PageForgePageComposition({
  assetUrl,
  mediaPlaceholders,
  children,
  settings,
  embedded,
  content,
  pageId,
  navigationLabels,
  hrefForPage,
}: PageForgePageCompositionProps) {
  const { document, sections } = content;
  const sectionById = new Map(sections.map(({ id, document: section }) => [id, section]));
  const photos =
    document.layout === "gallery"
      ? document.placements.flatMap((placement) => {
          const section = sectionById.get(placement.sectionId);
          if (!placement.visible || section?.kind !== "hero" || !section.image) return [];
          const src = assetUrl?.(section.image.assetId);
          return src
            ? [
                {
                  alt: section.image.alt,
                  caption: section.body,
                  id: placement.id,
                  src,
                  title: section.heading,
                },
              ]
            : [];
        })
      : undefined;

  function renderRegion(region: PageRegionId) {
    const placements = document.placements.filter(
      (placement) => placement.visible && placement.region === region,
    );
    if (!placements.length) return null;
    return placements.map((placement) => {
      const section = sectionById.get(placement.sectionId);
      return (
        section && (
          <PageForgeSectionView
            assetUrl={assetUrl}
            hrefForPage={hrefForPage}
            key={placement.id}
            language={settings.language}
            mediaPlaceholders={mediaPlaceholders}
            photos={photos}
            placement={placement}
            section={section}
          />
        )
      );
    });
  }

  const aside = document.layout === "split-scroll" ? renderRegion("aside") : null;
  return (
    <PageForgePageFrame
      embedded={embedded}
      hrefForPage={hrefForPage}
      navigationLabels={navigationLabels}
      pageId={pageId}
      settings={settings}
      title={document.title}
    >
      <CompositionLayout
        aside={aside}
        footer={renderRegion("footer")}
        header={renderRegion("header")}
        hero={renderRegion("hero")}
        layout={document.layout}
        main={renderRegion("main")}
      >
        {children}
      </CompositionLayout>
    </PageForgePageFrame>
  );
}

export function PageForgePageFrame({
  settings,
  pageId,
  navigationLabels,
  hrefForPage,
  embedded,
  title,
  grouped,
  children,
}: Omit<PageForgePageCompositionProps, "content" | "assetUrl" | "mediaPlaceholders"> & {
  title: string;
  grouped?: {
    body: ReactNode;
    header: PageForgePageDraft["document"]["header"];
    heroHeading: boolean;
  };
}) {
  const navigation = settings.navigation.flatMap((id) => {
    const href = hrefForPage(id);
    const label = navigationLabels[id];
    return href && label ? [{ href, id, label }] : [];
  });
  const home = settings.homePageId ? hrefForPage(settings.homePageId) : undefined;
  const language = settings.language?.split("-")[0]?.toLowerCase();
  const footerCopy = getPortfolioCopy(language === "es" || language === "tr" ? language : "en");

  return (
    <PageForgeTheme
      appearance={settings.appearance}
      className="@container relative grid min-w-0 bg-background text-foreground print:bg-white print:text-black"
      lang={settings.language}
      theme={settings.theme}
    >
      <CompositionFrame
        embedded={embedded}
        footer={settings.footer}
        footerLinks={footerCopy.footerLinks}
        footerNavigation={footerCopy.footerNavigation}
        grouped={grouped}
        home={home}
        navigation={navigation}
        pageId={pageId}
        siteTitle={settings.title}
        title={title}
      >
        {children}
      </CompositionFrame>
    </PageForgeTheme>
  );
}
