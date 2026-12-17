import type { ReactNode } from "react";

import { getMessages } from "@shared/i18n";
import type {
  PageForgeCollectionProjection,
  PageForgeDevice,
  PageForgeSectionDraft,
  PageForgeSectionNode,
  PageForgeSectionTheme,
  PlacementWidth,
} from "@shared/types/page";
import { getPortfolioThemeAppearance } from "@shared/types/portfolio/themes";
import { Card } from "@shared/ui/card";
import { ContentGroup } from "@shared/ui/content-group";
import { Gallery, GalleryItem } from "@shared/ui/gallery";
import { ItemCollections, ItemContent } from "@shared/ui/item-collections";
import { Media } from "@shared/ui/media";
import { Section } from "@shared/ui/section";
import { SectionBackground } from "@shared/ui/section-background";
import { SectionContent } from "@shared/ui/section-content";
import { SectionFooter } from "@shared/ui/section-footer";
import { SectionHeader } from "@shared/ui/section-header";
import { ContentTabs } from "@shared/ui/tabs";
import { ThemeScope } from "@shared/ui/theme-scope";

import { resolveBoundText } from "../../pages";
import { renderSectionBody } from "../../sections/render";
import { type BlockTools, splitStyle } from "./canvas-layout";
import { OrderedCards, semanticCopy } from "./SemanticCards";
import { ServiceCollection } from "./ServiceCollection";
import { visibilityClasses } from "./visibility";

type Host = {
  landmarks?: ReadonlyMap<string, number>;
  assetUrl: (id: string) => string;
  hrefForPage: (id: string) => string | undefined;
  collections?: readonly PageForgeCollectionProjection[];
  device?: PageForgeDevice;
  language?: string;
};
type Body = PageForgeSectionDraft["document"];
type ImageData = Omit<NonNullable<Body["cover"]>, "enabled">;
type Link = Extract<PageForgeSectionNode, { kind: "links" }>["items"][number];
type Actions = NonNullable<Body["header"]>["actions"];
type Leaf = Exclude<PageForgeSectionNode, { kind: "group" }>;
type Collection = Extract<PageForgeSectionNode, { kind: "group" }>["collection"];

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

function link(item: Link, host: Host) {
  const target = item.destination;
  let href: string | undefined;
  switch (target.type) {
    case "page":
      href = host.hrefForPage(target.pageId);
      break;
    case "external":
      href = target.url;
      break;
    case "node":
      href = `#node-${target.nodeId}`;
      break;
    case "anchor":
      href = `#${target.anchor}`;
      break;
  }
  return href ? (
    <a
      className="underline"
      href={href}
      key={item.id}
      rel={item.newTab ? "noopener noreferrer" : undefined}
      target={item.newTab ? "_blank" : undefined}
    >
      {item.label}
    </a>
  ) : null;
}
function actions(items: Actions, host: Host) {
  return items?.flatMap((item) => {
    const links = "items" in item ? item.items : [item];
    return links.map((entry) =>
      "disabled" in entry && entry.disabled ? (
        <button
          className="min-h-11 cursor-not-allowed text-muted-foreground"
          disabled
          key={entry.id}
          type="button"
        >
          {entry.label}
        </button>
      ) : (
        link(entry, host)
      ),
    );
  });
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
) {
  const { theme, fontStyle, ...props } = node.card ?? {};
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
      <Card
        {...props}
        className={
          featured && props.shimmer
            ? "isolate motion-shimmer after:-z-1 after:[animation-duration:calc(1.2s*var(--motion-decor,1))] after:[animation-delay:var(--transition-medium)] motion-reduce:after:animate-none"
            : undefined
        }
        data-featured-offer={featured || undefined}
        description={copy.description}
        shimmer={node.kind === "card" && props.shimmer}
        style={{ fontStyle }}
        title={copy.title}
      >
        {node.media && photo(node.media, host)}
        {copy.body}
        {node.kind === "service" && collection !== "comparison" && node.details?.length ? (
          <ItemContent body="" details={node.details.filter((line) => line.trim())} />
        ) : null}
        {node.kind === "service" && node.item.url && <a href={node.item.url}>{node.item.title}</a>}
        {actions(node.actions, host)}
      </Card>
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

function leaf(node: Leaf, host: Host, collection: Collection): ReactNode {
  switch (node.kind) {
    case "text":
      return (
        <>
          {node.heading && <h3>{node.heading}</h3>}
          <p className="whitespace-pre-wrap">{boundBody(node, host)}</p>
        </>
      );
    case "links":
      return (
        <div className="flex flex-wrap gap-md">{node.items.map((item) => link(item, host))}</div>
      );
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
      return card(node, host, collection);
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
    case "faq": {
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
      return <ItemCollections items={items} label={label} renderer={node.layout} />;
    }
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

function heading(header: Body["header"], id: string, host: Host) {
  if (!header || header.enabled === false) return null;
  const buttons = header.showActions !== false && actions(header.actions, host);
  if (!header.title)
    return (
      <>
        {header.eyebrow}
        {header.description}
        {buttons}
      </>
    );
  return (
    <SectionHeader
      accent={header.accent}
      actions={buttons}
      description={header.description}
      eyebrow={header.eyebrow}
      id={id}
      level={header.level ?? 2}
      stat={header.stat}
      textEffect={header.textEffect}
      title={header.title}
      variant={header.variant}
    />
  );
}

function decoration(background: Body["background"]) {
  if (!background) return null;
  const { gradient, customGradient, ...layers } = background;
  return customGradient ? (
    <SectionBackground {...layers} className="h-full" customGradient={customGradient} />
  ) : (
    <SectionBackground {...layers} className="h-full" gradient={gradient} />
  );
}

function groupClass(collection: Collection, split: boolean, count: number) {
  if (split) return "grid grid-cols-1 @min-[48rem]:grid-cols-(--columns)";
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

function collectionBody(
  collection: Collection,
  children: ReactNode[],
  visible: readonly PageForgeSectionNode[],
  host: Host,
  header: Body["header"],
) {
  const title = header?.enabled !== false && header?.title;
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
  tools,
  ...host
}: Host & {
  section: PageForgeSectionDraft;
  width: PlacementWidth;
  padding?: string;
  tools?: BlockTools;
}) {
  const { header, cover, content, footer, theme, background, anchor, alignment } = section.document;
  const headingId = `heading-${section.id}`;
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
        {leaf(node, host, parent?.collection)}
        {tools?.block(node)}
      </ThemeScope>
    ),
    device: host.device,
    group: (node, children, visible) => {
      if (!children.length) return null;
      const { collection } = node;
      const pair =
        !collection &&
        (node.layout === "grid" ||
          node.layout === "split" ||
          (node.layout === "row" && children.length === 2));
      const split = pair && children.length > 1;
      const percent = node.leftPercent ?? (node.layout === "split" ? 33 : 50);
      const gap = gaps[node.gap ?? 24];
      const group = (
        <ContentGroup
          className={groupClass(collection, split, children.length)}
          data-collection={collection}
          data-pair={(tools && pair) || undefined}
          id={`node-${node.id}`}
          key={node.id}
          layout={pair || collection ? "stack" : node.layout}
          style={{
            ...splitStyle(percent, gap),
            minHeight: node.minHeight,
            textAlign: node.alignment,
          }}
        >
          {collectionBody(collection, children, visible, host, header)}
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
    <ThemeScope {...scopeProps(theme)}>
      <Section
        {...sectionLabel(host, section, headingId)}
        background={decoration(background)}
        className="wrap-anywhere @max-[24rem]/placement:px-md"
        cover={cover?.enabled && photo(cover, host)}
        footer={
          footer &&
          footer.enabled !== false && (
            <SectionFooter
              actions={footer.showActions !== false && actions(footer.actions, host)}
              layout={footer.layout}
              links={footer.links?.map((item) => link(item, host))}
              showDivider={footer.showDivider}
              supportingText={footer.supportingText}
            />
          )
        }
        header={heading(header, headingId, host)}
        id={anchor}
        layout={section.document.width === "full" ? "bleed" : (section.document.width ?? width)}
        style={{ padding, textAlign: alignment }}
      >
        {body.length > 0 && <SectionContent>{body}</SectionContent>}
      </Section>
    </ThemeScope>
  );
}
