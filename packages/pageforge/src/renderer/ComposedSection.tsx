import type { CSSProperties, ReactNode } from "react";

import { getMessages } from "@internal/config/i18n";
import type {
  PageForgeCollectionProjection,
  PageForgeDevice,
  PageForgeSectionDraft,
  PageForgeSectionNode,
  PlacementWidth,
} from "@internal/types/page";
import { AccordionCollection } from "@mystudio/ui/accordion";
import { ContentGroup } from "@mystudio/ui/content-group";
import { Gallery, GalleryItem } from "@mystudio/ui/gallery";
import { ItemCollections, ItemContent } from "@mystudio/ui/item-collections";
import { Media } from "@mystudio/ui/media";
import { Section } from "@mystudio/ui/section";
import { SectionBackground } from "@mystudio/ui/section-background";
import { SectionContent } from "@mystudio/ui/section-content";
import {
  BasketCollection,
  MotionBackground,
  OrderedCards,
  previewGroupLayout,
  SearchCollection,
  SectionCountdown,
  ServiceCollection,
  SurfaceCard,
  semanticCopy,
  visibilityClasses,
} from "@mystudio/ui/sections/preview";
import { ThemeScopeProvider } from "@mystudio/ui/theme/providers";

import { resolveBoundText } from "../document/pages";
import { isSearchCollection } from "../document/sections/block-layout";
import { sectionReferences } from "../document/sections/identity";
import { renderSectionBody } from "../document/sections/render";
import { motionLabels } from "./background-media";
import type { BlockTools } from "./canvas-layout";
import { FormattedText } from "./FormattedText";
import { SectionInquiry } from "./SectionInquiry";
import { actions, heading, link, orderedLinks, sectionFooter, toolLinks } from "./section-actions";
import { scopeProps } from "./theme";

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

// The frame goes away where a picture fills its column. See isPicture.
const edgeToEdge =
  "[[data-flush-row]_[data-picture]_&]:absolute [[data-flush-row]_[data-picture]_&]:inset-0 [[data-flush-row]_[data-picture]_&]:rounded-none [[data-flush-row]_[data-picture]_&]:border-0 [[data-flush-row]_[data-picture]_&]:p-0 [[data-flush-row]_[data-picture]_&]:shadow-none [[data-flush-row]_[data-picture]_&]:[&_[data-slot=media-cover]]:aspect-auto [[data-flush-row]_[data-picture]_&]:[&_[data-slot=media-cover]]:size-full [[data-flush-row]_[data-picture]_&]:[&_[data-slot=media-cover]]:max-h-none [[data-flush-row]_[data-picture]_&]:[&_[data-slot=media-cover]]:rounded-none [[data-flush-row]_[data-picture]_&]:[&_img]:max-w-none [[data-flush-row]_[data-picture]_&]:[&_img]:object-cover";

function photo(image: ImageData, host: Host) {
  return (
    <Media
      caption={image.caption}
      className={`data-[crop=fit]:[&_img]:object-contain data-[aspect='1:1']:[&_[data-slot=media-cover]]:aspect-square data-[aspect='16:9']:[&_[data-slot=media-cover]]:aspect-video ${edgeToEdge}`}
      data-aspect={image.aspect}
      data-crop={image.crop}
      imageUrl={host.assetUrl(image.assetId)}
      title={image.alt}
    />
  );
}
type CardNode = Extract<Leaf, { kind: "service" | "card" }>;

// Visible copy is the only data that can reach the client-side search and basket.
function cardText(node: CardNode, host: Host) {
  if (node.kind === "service")
    return { body: node.item.body, description: node.item.meta, title: node.item.title };
  return {
    body: node.card?.showBody === false ? undefined : boundBody(node, host),
    description: node.card?.showDescription === false ? undefined : node.description,
    title: resolveBoundText(node.titleSource?.binding, node.title, host.collections ?? []),
  };
}

function card(node: CardNode, host: Host, collection: Collection, headingLevel: 2 | 3) {
  const { theme, ...surface } = node.card ?? {};
  const { presentation } = surface;
  // The project and content layouts constrain their image to a clipped frame.
  // Captions belong with the copy in those layouts, outside the crop.
  const framed = presentation?.kind === "content" || presentation?.kind === "project";
  const image = node.media && (framed ? { ...node.media, caption: undefined } : node.media);
  const featured = node.kind === "service" && node.item.highlight;
  const { body, description, title } = cardText(node, host);
  const copy =
    node.kind === "card"
      ? semanticCopy(
          { allowCode: !node.binding, description, showBody: surface.showBody },
          collection,
          title,
          body ?? "",
        )
      : {
          body: body && <p className="whitespace-pre-wrap">{body}</p>,
          description,
          title: interactive(collection) && collection !== "index" ? undefined : title,
        };
  return (
    <ThemeScopeProvider {...scopeProps(theme)}>
      <SurfaceCard
        actions={actions(node.actions, host, undefined, title)}
        description={copy.description}
        fallbackTitle={title}
        featured={featured}
        headingLevel={headingLevel}
        media={image && photo(image, host)}
        surface={surface}
        title={copy.title}
        tools={presentation?.kind === "tools" ? toolLinks(node.actions) : undefined}
      >
        {framed && node.media?.caption && <p className="text-sm">{node.media.caption}</p>}
        {copy.body}
        {node.kind === "service" && collection !== "comparison" && node.details?.length ? (
          <ItemContent body="" details={node.details.filter((line) => line.trim())} />
        ) : null}
        {node.kind === "service" && node.item.url && <a href={node.item.url}>{node.item.title}</a>}
      </SurfaceCard>
    </ThemeScopeProvider>
  );
}
function sectionLocale(host: Host) {
  return host.language?.split("-")[0] === "tr" ? "tr" : "en";
}
function sectionMessages(host: Host) {
  return getMessages(sectionLocale(host)).studio;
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
      <ServiceCollection
        entries={items}
        label={label}
        labels={collectionLabels(host)}
        layout="tabs"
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
              labels={sectionMessages(host).sectionTime}
              locale={sectionLocale(host) === "tr" ? "tr-TR" : "en-GB"}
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

// ThemeScopeProvider normally paints a matching backdrop when the palette changes.
// Transparent sections instead need the text colors of the surface underneath.
const transparentSurface = {
  "--foreground": "inherit",
  "--muted-foreground": "inherit",
  backgroundColor: "transparent",
  color: "inherit",
};

/** A filled surface needs its own text colour. The theme's text is made for the page behind it. */
function filledSurface(background: Body["background"]): CSSProperties | undefined {
  const surface = background?.enabled === false ? undefined : background?.surface;
  if (surface !== "primary" && surface !== "destructive") return undefined;
  const color = `var(--${surface}-foreground)`;
  return { "--foreground": color, "--muted-foreground": color, color } as CSSProperties;
}

/** In a row without a gap, a section that is only a picture fills its column. */
function isPicture({ content, footer, header }: Body) {
  return content.length === 1 && content[0]?.kind === "media" && !header && !footer;
}

const sectionClass = [
  "wrap-anywhere @max-[24rem]/placement:px-md",
  "data-[alignment=center]:[&>[data-heading-layout]>div]:justify-center data-[alignment=center]:[&>[data-heading-layout]_p]:justify-self-center",
  "data-[alignment=right]:[&>[data-heading-layout]>div]:justify-end data-[alignment=right]:[&>[data-heading-layout]_p]:justify-self-end",
  // Columns that meet edge to edge share one height.
  "[[data-flush-row]_&]:h-full [[data-flush-row]_&]:justify-center [[data-flush-row]_&]:data-picture:min-h-80",
].join(" ");

function documentHeader(header: Body["header"], heroHeading?: boolean): Body["header"] {
  if (!header || heroHeading === undefined) return header;
  if (heroHeading) return { ...header, level: 1 };
  return header.level === 1 ? { ...header, level: 2 } : header;
}

function cardEntries(visible: readonly PageForgeSectionNode[], children: ReactNode[], host: Host) {
  return visible.flatMap((node, index) =>
    node.kind === "card"
      ? [
          {
            ...cardText(node, host),
            content: children[index],
            id: node.id,
            visibility: host.device ? undefined : node.visibility,
          },
        ]
      : [],
  );
}

function collectionBody(
  { collection, gap }: Group,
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
    };
    if (collection === "basket")
      return <BasketCollection {...props} labels={sectionMessages(host).sectionBasket} />;
    return (
      <SearchCollection
        {...props}
        editing={editing}
        gap={gap}
        key={collection}
        labels={collectionLabels(host)}
        layout={collection}
        locale={sectionLocale(host)}
      />
    );
  }
  if (collection === "steps" || collection === "timeline")
    return (
      <OrderedCards
        device={host.device}
        label={title || collectionLabels(host)[collection]}
        layout={collection}
        nodes={visible.map((node) => ({
          current: node.kind === "card" && !!node.current,
          id: node.id,
          visibility: node.visibility,
        }))}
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
      labels={labels}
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
      <ThemeScopeProvider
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
      </ThemeScopeProvider>
    ),
    device: host.device,
    group: (node, children, visible) => {
      if (!children.length && !isSearchCollection(node.collection)) {
        return emptyGroupTarget(node);
      }
      const { collection } = node;
      const { pair, split, percent, ...layout } = previewGroupLayout(node, children.length);
      const group = (
        <ContentGroup
          {...layout}
          data-collection={collection}
          data-pair={(tools && pair) || undefined}
          id={`node-${node.id}`}
          key={node.id}
        >
          {collectionBody(node, children, visible, host, header, !!tools)}
          {split ? tools?.split(node, percent) : null}
        </ContentGroup>
      );
      const visibility = visibilityClasses(host.device, node.visibility);
      return node.theme || visibility ? (
        <ThemeScopeProvider className={visibility} key={node.id} {...scopeProps(node.theme)}>
          {group}
        </ThemeScopeProvider>
      ) : (
        group
      );
    },
  });
  return (
    <ThemeScopeProvider
      {...scopeProps(theme)}
      style={transparent ? transparentSurface : filledSurface(background)}
    >
      <Section
        {...sectionLabel(host, section, headingId)}
        background={decoration(background)}
        className={sectionClass}
        cover={cover?.enabled && photo(cover, host)}
        data-alignment={alignment}
        data-picture={isPicture(section.document) ? "" : undefined}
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
            labels={motionLabels(host)}
            poster={motion.assetId && host.assetUrl(motion.assetId)}
            src={
              motion.kind === "video" ? "/artwork/motion/tides.webm" : "/artwork/motion/tides.gif"
            }
            still="/artwork/motion/tides.png"
          />
        )}
      </Section>
    </ThemeScopeProvider>
  );
}
