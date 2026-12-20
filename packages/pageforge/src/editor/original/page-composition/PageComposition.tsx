import Image from "next/image";
import { type ReactNode, useId } from "react";

import type {
  PageForgePageContent,
  PageForgePlacement,
  PageForgeSection,
  PageForgeSettings,
} from "@internal/types";
import { getPortfolioCopy, type PageRegionId } from "@internal/types";
import type { PageForgePageDraft } from "@internal/types/page";
import { Button } from "@mydevstudio/ui/button";
import { cn } from "@mydevstudio/ui/cn";
import { Footer } from "@mydevstudio/ui/footer";
import { Section } from "@mydevstudio/ui/section";

import { PageForgeGalleryContent } from "../gallery/GalleryContent";
import { PageForgeGalleryPhoto } from "../gallery/PageForgeGalleryPhoto";
import { centeredListVariants, PageForgeListContent } from "../list/ListContent";
import { PageForgeMenuContent } from "../menu/MenuContent";
import { PageForgeTheme } from "../page-theme/PageForgeTheme";

type GalleryPhotos = Parameters<typeof PageForgeGalleryPhoto>[0]["photos"];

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

export const shellWidth = "mx-auto w-full max-w-6xl px-md @min-[40rem]:px-xl";
const focusLink =
  "rounded-sm focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-ring";
const bodyText = "whitespace-pre-wrap wrap-anywhere leading-relaxed";

const sectionRenderers = {
  cta: (
    { destination, label }: Extract<PageForgeSection, { kind: "cta" }>,
    variant: string,
    hrefForPage: ResolvePage,
  ) => {
    const href = destination.type === "page" ? hrefForPage(destination.pageId) : destination.url;
    return href ? (
      <Button
        className="h-auto max-w-full whitespace-normal wrap-break-word py-s"
        href={href}
        variant={variant === "link" ? "link" : "default"}
      >
        {label}
      </Button>
    ) : null;
  },
  hero: (
    { body, image }: Extract<PageForgeSection, { kind: "hero" }>,
    assetUrl?: ResolvePage,
    gallery?: { photos: GalleryPhotos; id: string },
  ) => {
    const src = image && assetUrl?.(image.assetId);
    const photo = gallery?.photos.find(({ id }) => id === gallery.id);
    return (
      <div className="grid gap-md">
        {body && <p className={cn(bodyText, "text-lg")}>{body}</p>}
        {gallery && photo ? (
          <PageForgeGalleryPhoto photo={photo} photos={gallery.photos} />
        ) : (
          image && (
            <div className="relative aspect-video overflow-hidden rounded-xl bg-muted">
              {src && (
                <Image
                  alt={image.alt}
                  className="object-cover"
                  fill
                  sizes="(min-width: 768px) 60vw, 100vw"
                  src={src}
                  unoptimized
                />
              )}
            </div>
          )
        )}
      </div>
    );
  },
  list: (
    section: Extract<PageForgeSection, { kind: "list" }>,
    variant: string,
    language?: string,
  ) => <PageForgeListContent language={language} section={section} variant={variant} />,
  text: ({ body, menu }: Extract<PageForgeSection, { kind: "text" }>, language?: string) =>
    body || menu ? (
      <div className="grid gap-md">
        {body && <p className={bodyText}>{body}</p>}
        {menu && <PageForgeMenuContent language={language} menu={menu} />}
      </div>
    ) : null,
};

function sectionBody(
  section: PageForgeSection,
  options: {
    variant: string;
    hrefForPage: ResolvePage;
    assetUrl?: ResolvePage;
    language?: string;
    mediaPlaceholders?: boolean;
    photos?: { photos: GalleryPhotos; id: string };
  },
) {
  const { variant, hrefForPage, assetUrl, language, mediaPlaceholders, photos } = options;
  switch (section.kind) {
    case "cta":
      return sectionRenderers.cta(section, variant, hrefForPage);
    case "hero":
      return sectionRenderers.hero(section, assetUrl, photos);
    case "gallery":
      return (
        <PageForgeGalleryContent
          body={section.body}
          images={section.images.flatMap((image) => {
            const src = assetUrl?.(image.assetId);
            return src ? [{ ...image, src }] : [];
          })}
          language={language}
          placeholders={mediaPlaceholders}
          variant={variant}
        />
      );
    case "list":
      return sectionRenderers.list(section, variant, language);
    default:
      return sectionRenderers.text(section, language);
  }
}

export function PageForgeSectionView({
  assetUrl,
  mediaPlaceholders,
  photos,
  language,
  section,
  placement,
  hrefForPage,
  heroHeading,
  padding,
}: {
  assetUrl?: ResolvePage;
  heroHeading?: boolean;
  padding?: string;
  mediaPlaceholders?: boolean;
  photos?: GalleryPhotos;
  language?: string;
  section: PageForgeSection;
  placement: PageForgePlacement;
  hrefForPage: ResolvePage;
}) {
  const headingId = useId();
  const Heading = heroHeading ? "h1" : "h2";
  const { variant, width, surface } = placement.presentation;
  const body = sectionBody(section, {
    assetUrl,
    hrefForPage,
    language,
    mediaPlaceholders,
    photos: photos && { id: placement.id, photos },
    variant,
  });
  if (!section.heading && !body) return null;
  return (
    <Section
      aria-labelledby={section.heading ? headingId : undefined}
      className={cn(
        "my-0 grid min-w-0 gap-lg p-0 @min-[64rem]:gap-xl",
        width === "reading" && "mx-auto w-full max-w-prose",
        width === "bleed" &&
          surface !== "card" &&
          "px-md py-(--spacing-2xl) @min-[64rem]:px-xl @min-[64rem]:py-(--spacing-3xl)",
        surface === "muted" && "bg-muted",
        surface === "card" && "rounded-xl border border-border bg-card p-md @min-[64rem]:p-lg",
        ((section.kind === "hero" && variant === "centered") ||
          (section.kind === "list" && centeredListVariants.has(variant))) &&
          "text-center",
      )}
      data-section-layout={variant}
      data-section-surface={surface}
      data-section-type={section.kind}
      data-section-width={width}
      header={
        section.heading && (
          <Heading
            className="wrap-break-word text-2xl font-semibold tracking-tight @min-[40rem]:text-3xl"
            id={headingId}
          >
            {section.heading}
          </Heading>
        )
      }
      layout={width}
      style={{ padding }}
    >
      {body}
    </Section>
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
    return (
      <div
        className={cn(
          "grid min-w-0 content-start gap-xl",
          region === "main" && document.layout === "gallery" && "@min-[40rem]:grid-cols-2",
          region === "hero" &&
            document.layout === "cover" &&
            "min-h-64 place-content-center rounded-xl bg-muted p-xl text-center",
        )}
        data-pageforge-region={region}
      >
        {placements.map((placement) => {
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
        })}
      </div>
    );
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
      {renderRegion("header")}
      {renderRegion("hero")}
      <div
        className={cn("grid min-w-0 gap-xl", aside && "@min-[48rem]:grid-cols-[2fr_minmax(0,1fr)]")}
      >
        <div className="grid min-w-0 content-start gap-xl">{renderRegion("main")}</div>
        {aside && (
          <aside
            aria-label="Related content"
            className="min-w-0 @min-[48rem]:sticky @min-[48rem]:top-(--spacing-xl) @min-[48rem]:self-start print:static"
          >
            {aside}
          </aside>
        )}
      </div>
      {children}
      {renderRegion("footer")}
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
  const mainId = useId();
  const Content = embedded ? "section" : "main";
  const PageHeading = embedded ? "h2" : "h1";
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
      <a
        className={cn(
          focusLink,
          "sr-only focus:not-sr-only focus:absolute focus:z-10 focus:bg-background focus:p-sm",
        )}
        href={`#${mainId}`}
      >
        Skip to content
      </a>
      <header
        className="min-w-0 border-b border-border print:hidden"
        data-page-header={grouped && (grouped.header ?? "standard")}
      >
        <div
          className={cn(
            shellWidth,
            "flex flex-wrap items-center gap-sm @min-[40rem]:justify-between",
            grouped?.header === "compact" ? "py-s" : "py-md",
          )}
        >
          {home ? (
            <a className={cn(focusLink, "max-w-full wrap-break-word font-semibold")} href={home}>
              {settings.title}
            </a>
          ) : (
            <span className="min-w-0 wrap-anywhere font-semibold">{settings.title}</span>
          )}
          {navigation.length > 0 && (
            <nav aria-label="Site" className="min-w-0 max-w-full">
              <ul className="flex flex-wrap gap-x-(--spacing-lg) gap-y-(--spacing-sm)">
                {navigation.map(({ id, href, label }) => (
                  <li className="min-w-0 wrap-anywhere" key={id}>
                    <a
                      aria-current={id === pageId ? "page" : undefined}
                      className={cn(
                        focusLink,
                        "wrap-anywhere underline-offset-4 hover:underline aria-[current=page]:underline",
                      )}
                      href={href}
                    >
                      {label}
                    </a>
                  </li>
                ))}
              </ul>
            </nav>
          )}
        </div>
      </header>
      <Content
        aria-label={embedded ? title : undefined}
        className={cn(
          !grouped && shellWidth,
          "grid min-w-0 gap-xl",
          !grouped?.heroHeading && "py-xl @min-[40rem]:py-(--spacing-2xl)",
        )}
        id={mainId}
        tabIndex={-1}
      >
        {!grouped?.heroHeading && (
          <PageHeading
            className={cn(
              grouped && shellWidth,
              "wrap-anywhere text-3xl font-semibold tracking-tight @min-[40rem]:text-4xl",
            )}
          >
            {title}
          </PageHeading>
        )}
        {grouped?.body}
        {grouped && children ? (
          <div className={cn(shellWidth, "grid gap-xl")}>{children}</div>
        ) : (
          children
        )}
      </Content>
      {settings.footer && (
        <Footer
          brand={home ? <a href={home}>{settings.title}</a> : settings.title}
          className="print:hidden"
          contentClassName={shellWidth}
          description={settings.footer}
          groups={navigation.length ? [{ links: navigation, title: footerCopy.footerLinks }] : []}
          navigationLabel={footerCopy.footerNavigation}
        />
      )}
    </PageForgeTheme>
  );
}
