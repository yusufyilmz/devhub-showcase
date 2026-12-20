import type { ReactNode } from "react";

import { getMessages } from "@internal/config/i18n";
import type {
  PageForgeCollectionProjection,
  PageForgeDevice,
  PageForgeSectionDraft,
  PageForgeSectionNode,
  PageForgeSectionTheme,
  PlacementWidth,
} from "@internal/types/page";
import { getPortfolioThemeAppearance } from "@internal/types/portfolio/themes";
import { AccordionCollection } from "@mydevstudio/ui/accordion";
import { ContentGroup } from "@mydevstudio/ui/content-group";
import { Gallery, GalleryItem } from "@mydevstudio/ui/gallery";
import { ItemCollections, ItemContent } from "@mydevstudio/ui/item-collections";
import { Media } from "@mydevstudio/ui/media";
import { Section } from "@mydevstudio/ui/section";
import { SectionBackground } from "@mydevstudio/ui/section-background";
import { SectionContent } from "@mydevstudio/ui/section-content";
import { ContentTabs } from "@mydevstudio/ui/tabs";
import { ThemeScope } from "@mydevstudio/ui/theme-scope";

import { resolveBoundText } from "../../pages";
import { isSearchCollection } from "../../sections/block-layout";
import { sectionReferences } from "../../sections/identity";
import { renderSectionBody } from "../../sections/render";
import { BasketCollection } from "./BasketCollection";
import { type BlockTools, splitStyle } from "./canvas-layout";
import { FormattedText } from "./FormattedText";
import { MotionBackground } from "./MotionBackground";
import { SearchCollection } from "./SearchCollection";
import { actions, heading, link, orderedLinks, sectionFooter } from "./SectionActions";
import { SectionCountdown } from "./SectionCountdown";
import { SectionInquiry } from "./SectionInquiry";
import { OrderedCards, semanticCopy } from "./SemanticCards";
import { ServiceCollection } from "./ServiceCollection";
import { SurfaceCard } from "./SurfaceCard";
import { visibilityClasses } from "./visibility";

type Host = {
  allowEmailDraft?: boolean;
  landmarks?: ReadonlyMap<string, number>;
  assetUrl: (id: string) => string;
  hrefForPage: (id: string) => string | undefined;
  collections?: readonly PageForgeCollectionProjection[];
  device?: PageForgeDevice;
  language?: string;
};
type Body = PageForgeSectionDraft["document"];
type ImageData = Omit<NonNullable<Body["cover"]>, "enabled">;
type Leaf = Exclude<PageForgeSectionNode, { kind: "group" }>;
type Group = Extract<PageForgeSectionNode, { kind: "group" }>;
type Collection = Group["collection"];

function interactive(value: Collection) {
  return (
    value === "tabs" ||
    value === "accordion" ||
    value === "carousel" ||
    value === "numbered" ||
    value === "comparison" ||
    value === "index"
  );
}

export function scopeProps(value: PageForgeSectionTheme = {}) {
  const { mode, brand, theme, ...overrides } = value;
  const preset = overrides["portfolio-theme"];
  const appearance = preset ? { ...getPortfolioThemeAppearance(preset), ...overrides } : overrides;
  return { appearance, brand, mode: mode === "system" ? undefined : mode, theme };
}

function photo(image: ImageData, host: Host) {
  return (
    <Media
      caption={image.caption}
      className="data-[crop=fit]:[&_img]:object-contain data-[aspect='1:1']:[&_[data-slot=media-cover]]:aspect-square data-[aspect='16:9']:[&_[data-slot=media-cover]]:aspect-video"
      data-aspect={image.aspect}
      data-crop={image.crop}
      imageUrl={host.assetUrl(image.assetId)}
      title={image.alt}
    />
  );
}
function card(
  node: Extract<Leaf, { kind: "service" | "card" }>,
  host: Host,
  collection: Collection,
  headingLevel: 2 | 3,
) {
  const { theme, presentation } = node.card ?? {};
  // The project and content layouts constrain their image to a clipped frame.
  // Captions belong with the copy in those layouts, outside the crop.
  const framed = presentation?.kind === "content" || presentation?.kind === "project";
  const image = node.media && (framed ? { ...node.media, caption: undefined } : node.media);
  const featured = node.kind === "service" && node.item.highlight;
  const title =
    node.kind === "card"
      ? resolveBoundText(node.titleSource?.binding, node.title, host.collections ?? [])
      : node.item.title;
  const copy =
    node.kind === "card"
      ? semanticCopy(node, collection, title, boundBody(node, host))
      : {
          body: node.item.body && <p className="whitespace-pre-wrap">{node.item.body}</p>,
          description: node.item.meta,
          title: interactive(collection) && collection !== "index" ? undefined : title,
        };
  return (
    <ThemeScope {...scopeProps(theme)}>
      <SurfaceCard
        actions={actions(node.actions, host, undefined, title)}
        description={copy.description}
        fallbackTitle={title}
        featured={featured}
        headingLevel={headingLevel}
        media={image && photo(image, host)}
        surface={node.card}
        title={copy.title}
        tools={node.card?.presentation?.kind === "tools" ? node.actions : undefined}
      >
        {framed && node.media?.caption && <p className="text-sm">{node.media.caption}</p>}
        {copy.body}
        {node.kind === "service" && collection !== "comparison" && node.details?.length ? (
          <ItemContent body="" details={node.details.filter((line) => line.trim())} />
        ) : null}
        {node.kind === "service" && node.item.url && <a href={node.item.url}>{node.item.title}</a>}
      </SurfaceCard>
    </ThemeScope>
  );
}
function sectionMessages(host: Host) {
  return getMessages(host.language?.split("-")[0] === "tr" ? "tr" : "en").studio;
}
function collectionLabels(host: Host) {
  return sectionMessages(host).sectionLayouts;
}
function boundBody(node: Extract<Leaf, { kind: "text" | "card" }>, host: Host) {
  const value = resolveBoundText(node.binding, node.body ?? "", host.collections ?? []);
  return node.binding && !value.trim()
    ? sectionMessages(host).sectionBindings.contentUnavailable
    : value;
}

function landmarkName(host: Host, id: string, name: string) {
  const number = host.landmarks?.get(id);
  return number ? `${name} · ${number}` : name;
}

function sectionLabel(host: Host, section: PageForgeSectionDraft, id: string) {
  const header = section.document.header;
  if (!header?.title || header.enabled === false) return {};
  return host.landmarks?.has(section.id)
    ? { "aria-label": landmarkName(host, section.id, header.title) }
    : { "aria-labelledby": id };
}

function faq(node: Extract<Leaf, { kind: "faq" }>, host: Host) {
  const label = landmarkName(host, node.id, collectionLabels(host).faq);
  const items = node.items.map((item) => ({
    content: (
      <>
        <p className="whitespace-pre-wrap">{item.answer}</p>
        {item.media && photo(item.media, host)}
        {item.links?.map((entry) => link(entry, host))}
      </>
    ),
    id: item.id,
    title: item.question,
  }));
  if (node.layout === "tabs")
    return (
      <ContentTabs
        className="[&_[role=tab]]:basis-48"
        data-renderer="tabs"
        items={items.map((item) => ({
          ...item,
          title: <span className="min-w-0 wrap-anywhere whitespace-normal">{item.title}</span>,
        }))}
        label={label}
      />
    );
  if (node.layout === "accordion" && host.landmarks?.has(node.id))
    return (
      <AccordionCollection
        data-renderer="accordion"
        data-slot="item-collections"
        defaultOpenItemId={items[0]?.id}
        items={items.map((item) => ({
          ...item,
          title: (
            <>
              {item.title}
              <span className="sr-only"> · {label}</span>
            </>
          ),
        }))}
        label={label}
      />
    );
  return <ItemCollections items={items} label={label} renderer={node.layout} />;
}

function leaf(node: Leaf, host: Host, collection: Collection, headingLevel: 2 | 3): ReactNode {
  switch (node.kind) {
    case "text":
      return (
        <>
          {node.heading && <h3>{node.heading}</h3>}
          {node.format === "markdown" && !node.binding ? (
            <FormattedText body={node.body} />
          ) : (
            <p className="whitespace-pre-wrap">{boundBody(node, host)}</p>
          )}
          {node.countdown && (
            <SectionCountdown
              config={node.countdown}
              key={node.countdown.target}
              language={host.language}
            />
          )}
          {node.inquiry && (
            <SectionInquiry
              enabled={host.allowEmailDraft}
              language={host.language}
              recipient={node.inquiry.recipient}
            />
          )}
        </>
      );
    case "links":
      return orderedLinks(node.items, node.layout, host);
    case "media":
      return photo(node.media, host);
    case "video":
      return (
        <Media
          imageUrl={node.poster && host.assetUrl(node.poster.assetId)}
          title={node.title}
          youtubeId={node.youtubeId}
        />
      );
    case "service":
    case "card":
      return card(node, host, collection, headingLevel);
    case "gallery": {
      const label = landmarkName(host, node.id, collectionLabels(host).gallery);
      if (node.layout === "masonry" || node.layout === "cards") {
        return (
          <ItemCollections
            items={node.images.map((image) => ({
              content: null,
              id: image.id,
              media: photo({ ...image, caption: undefined }, host),
              title: image.caption || image.alt,
            }))}
            label={label}
            renderer={node.layout}
          />
        );
      }
      return (
        <Gallery
          label={label}
          layout={
            node.layout === "featured" ? "mosaic" : node.layout === "carousel" ? "carousel" : "grid"
          }
        >
          {node.images.map((image, index) => (
            <GalleryItem
              key={image.id}
              size={node.layout === "featured" && index === 0 ? "feature" : "tile"}
              title={image.caption}
            >
              {photo({ ...image, caption: undefined }, host)}
            </GalleryItem>
          ))}
        </Gallery>
      );
    }
    case "faq":
      return faq(node, host);
    case "widget":
      return null;
  }
}
const gaps = {
  8: "var(--spacing-s)",
  16: "var(--spacing-md)",
  24: "var(--spacing-lg)",
  32: "var(--spacing-xl)",
};

function decoration(background: Body["background"]) {
  if (!background || background.enabled === false) return null;
  const {
    gradient,
    customGradient,
    enabled: _enabled,
    motionMedia: _motion,
    ...layers
  } = background;
  return customGradient ? (
    <SectionBackground {...layers} className="h-full" customGradient={customGradient} />
  ) : (
    <SectionBackground {...layers} className="h-full" gradient={gradient} />
  );
}

// ThemeScope normally paints a matching backdrop when the palette changes.
// Transparent sections instead need the text colors of the surface underneath.
const transparentSurface = {
  "--foreground": "inherit",
  "--muted-foreground": "inherit",
  backgroundColor: "transparent",
  color: "inherit",
};

function documentHeader(header: Body["header"], heroHeading?: boolean): Body["header"] {
  if (!header || heroHeading === undefined) return header;
  if (heroHeading) return { ...header, level: 1 };
  return header.level === 1 ? { ...header, level: 2 } : header;
}

function groupClass({ collection, layout, smallScreens }: Group, split: boolean, count: number) {
  const keep = smallScreens === "keep";
  if (split)
    return keep
      ? "grid grid-cols-(--columns)"
      : "grid grid-cols-1 @min-[48rem]:grid-cols-(--columns)";
  if (!collection && layout === "row" && count > 2)
    return keep
      ? "flex-row [&>*]:min-w-0 [&>*]:flex-1"
      : "@min-[48rem]:flex-row @min-[48rem]:[&>*]:min-w-0 @min-[48rem]:[&>*]:flex-1";
  if (!collection && layout === "masonry") return keep ? "columns-2" : "@max-[48rem]:columns-1";
  if (collection === "walkthrough") return "divide-y divide-border [&>*]:pb-md";
  if (count < 2) return undefined;
  if (collection === "bento")
    return "grid grid-cols-1 @min-[48rem]:grid-cols-2 @min-[48rem]:[&>:first-child]:row-span-2";
  if (collection === "metrics") return "grid grid-cols-1 @min-[48rem]:grid-cols-3";
  if (
    collection === "gallery" ||
    collection === "packages" ||
    collection === "quotes" ||
    collection === "facts"
  )
    return "grid grid-cols-1 @min-[48rem]:grid-cols-2";
  return undefined;
}

function splitEligible({ collection, layout }: Group, count: number) {
  return (
    !collection && (layout === "grid" || layout === "split" || (layout === "row" && count === 2))
  );
}

function cardEntries(visible: readonly PageForgeSectionNode[], children: ReactNode[], host: Host) {
  // Match exactly the projected copy shown by card(). Never pass the binding,
  // private collection, hidden fields or the whole draft to interactive filters.
  return visible.flatMap((node, index) =>
    node.kind === "card"
      ? [
          {
            body: node.card?.showBody === false ? undefined : boundBody(node, host),
            content: children[index],
            description: node.card?.showDescription === false ? undefined : node.description,
            id: node.id,
            title: resolveBoundText(node.titleSource?.binding, node.title, host.collections ?? []),
            visibility: host.device ? undefined : node.visibility,
          },
        ]
      : [],
  );
}

function collectionBody(
  collection: Collection,
  children: ReactNode[],
  visible: readonly PageForgeSectionNode[],
  host: Host,
  header: Body["header"],
  editing: boolean,
) {
  const title = header?.enabled !== false && header?.title;
  if (collection === "basket" || isSearchCollection(collection)) {
    const props = {
      entries: cardEntries(visible, children, host),
      label: title || collectionLabels(host)[collection],
      language: host.language,
    };
    if (collection === "basket") return <BasketCollection {...props} />;
    return <SearchCollection {...props} editing={editing} key={collection} layout={collection} />;
  }
  if (collection === "steps" || collection === "timeline")
    return (
      <OrderedCards
        device={host.device}
        label={title || collectionLabels(host)[collection]}
        layout={collection}
        nodes={visible}
      >
        {children}
      </OrderedCards>
    );
  if (!interactive(collection)) return children;
  const labels = collectionLabels(host);
  const label = collection === "comparison" ? labels.comparison : labels.services;
  return (
    <ServiceCollection
      entries={visible.flatMap((child, index) =>
        child.kind === "service"
          ? [
              {
                content: children[index],
                details:
                  collection === "comparison" && child.card?.showBody !== false
                    ? child.details
                    : undefined,
                id: child.id,
                title: child.item.title,
                visibility: host.device ? undefined : child.visibility,
              },
            ]
          : [],
      )}
      label={title ? `${title} · ${label}` : label}
      language={host.language}
      layout={collection}
    />
  );
}

export function ComposedSection({
  section,
  width,
  padding,
  heroHeading,
  tools,
  ...host
}: Host & {
  section: PageForgeSectionDraft;
  width: PlacementWidth;
  padding?: string;
  /** A page owns its heading hierarchy. Standalone previews keep the authored level. */
  heroHeading?: boolean;
  tools?: BlockTools;
}) {
  const { cover, content, footer, theme, background, anchor, alignment } = section.document;
  const header = documentHeader(section.document.header, heroHeading);
  const transparent =
    background?.enabled === false || !background?.surface || background.surface === "transparent";
  const motion = background?.enabled === false ? undefined : background?.motionMedia;
  const headingId = `heading-${section.id}`;
  let linkTargets: Set<string> | undefined;
  function emptyGroupTarget(node: Group) {
    // Older published documents could link to a group that was empty when saved.
    if (node.children.length) return null;
    linkTargets ??= new Set(sectionReferences(section).nodeId);
    return linkTargets.has(node.id) ? (
      <span
        aria-hidden="true"
        className={`absolute ${visibilityClasses(host.device, node.visibility)}`}
        id={`node-${node.id}`}
        key={node.id}
      />
    ) : null;
  }
  const body = renderSectionBody<ReactNode>(content, {
    block: (node, parent) => (
      <ThemeScope
        {...scopeProps(node.theme)}
        className={visibilityClasses(host.device, node.visibility)}
        data-block={tools ? node.id : undefined}
        data-selected={tools?.selected === node.id || undefined}
        id={`node-${node.id}`}
        key={node.id}
        style={{ minHeight: node.minHeight }}
      >
        {leaf(node, host, parent?.collection, header?.level === 1 ? 2 : 3)}
        {tools?.block(node)}
      </ThemeScope>
    ),
    device: host.device,
    group: (node, children, visible) => {
      if (!children.length && !isSearchCollection(node.collection)) {
        return emptyGroupTarget(node);
      }
      const { collection } = node;
      const pair = splitEligible(node, children.length);
      const split = pair && children.length > 1;
      const percent = node.leftPercent ?? (node.layout === "split" ? 33 : 50);
      const gap = gaps[node.gap ?? 24];
      const group = (
        <ContentGroup
          className={groupClass(node, split, children.length)}
          data-collection={collection}
          data-pair={(tools && pair) || undefined}
          id={`node-${node.id}`}
          key={node.id}
          layout={pair || collection || node.layout === "row" ? "stack" : node.layout}
          style={{
            ...splitStyle(percent, gap),
            minHeight: node.minHeight,
            textAlign: node.alignment,
          }}
        >
          {collectionBody(collection, children, visible, host, header, !!tools)}
          {split ? tools?.split(node, percent) : null}
        </ContentGroup>
      );
      const visibility = visibilityClasses(host.device, node.visibility);
      return node.theme || visibility ? (
        <ThemeScope className={visibility} key={node.id} {...scopeProps(node.theme)}>
          {group}
        </ThemeScope>
      ) : (
        group
      );
    },
  });
  return (
    <ThemeScope {...scopeProps(theme)} style={transparent ? transparentSurface : undefined}>
      <Section
        {...sectionLabel(host, section, headingId)}
        background={decoration(background)}
        className="wrap-anywhere @max-[24rem]/placement:px-md data-[motion-alignment=center]:[&>[data-heading-layout]_p]:justify-self-center"
        cover={cover?.enabled && photo(cover, host)}
        data-motion-alignment={motion && alignment}
        footer={sectionFooter(footer, host)}
        header={heading(header, headingId, host)}
        id={anchor}
        layout={
          width === "reading"
            ? "reading"
            : section.document.width === "full"
              ? "bleed"
              : (section.document.width ?? width)
        }
        style={{ padding, textAlign: alignment }}
      >
        {body.length > 0 && <SectionContent>{body}</SectionContent>}
        {motion && (
          <MotionBackground
            key={`${motion.kind}:${motion.assetId ?? ""}`}
            kind={motion.kind}
            language={host.language}
            poster={motion.assetId && host.assetUrl(motion.assetId)}
          />
        )}
      </Section>
    </ThemeScope>
  );
}
