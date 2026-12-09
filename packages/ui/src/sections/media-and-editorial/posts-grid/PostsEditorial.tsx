"use client";

import { useState } from "react";

import { cn } from "cn";

import { getSocialWork } from "@shared/types";
import { safeLink } from "@shared/utils";

import { StudioButton } from "../../../actions/studio-button";
import { Card } from "../../../cards";
import { isSectionImage } from "../../../display/media/iis-section-image";
import { WorkMedia } from "../../../display/media/WorkMedia";
import { Chip } from "../../../feedback/tag";
import { Eyebrow } from "../../../typography/Eyebrow";
import { SectionHeading } from "../../../typography/section-heading/SectionHeading";
import type { SectionProps } from "../../types";

export type PostsEditorialLayout = "featured-article" | "issue-index" | "filtered-index";

type EditorialSection = SectionProps["section"];
type EditorialItem = EditorialSection["items"][number];

const editorialLabels = {
  en: {
    all: "All stories",
    cover: "Read the cover story",
    filter: "Story categories",
    read: "Read story",
  },
  es: {
    all: "Todos los artículos",
    cover: "Leer el artículo de portada",
    filter: "Categorías",
    read: "Leer artículo",
  },
  tr: {
    all: "Tüm yazılar",
    cover: "Kapak yazısını oku",
    filter: "Yazı kategorileri",
    read: "Yazıyı oku",
  },
};

const editorialArticleLink =
  "inline-flex min-h-11 w-fit items-center justify-center rounded-xs bg-foreground/90 px-md text-sm font-medium text-background hover:bg-foreground focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring";

function ArticleArtwork({ className, item }: { className: string; item: EditorialItem }) {
  if (!isSectionImage(item.imageUrl)) return null;
  return (
    <div
      className={cn(
        "min-w-0 overflow-hidden rounded-sm bg-muted [&_.work-media]:h-full [&_img]:h-full [&_img]:rounded-none",
        className,
      )}
    >
      <WorkMedia imageUrl={item.imageUrl} title={item.title} />
    </div>
  );
}

function EditorialReadLink({
  item,
  label,
  distinguish = false,
}: {
  item: EditorialItem;
  label: string;
  distinguish?: boolean;
}) {
  if (!safeLink(item.url) || getSocialWork(item.url)) return null;
  return (
    <StudioButton
      aria-label={distinguish ? `${label}: ${item.title}` : undefined}
      className={editorialArticleLink}
      href={item.url}
      variant="unstyled"
    >
      {label}
    </StudioButton>
  );
}

function CoverStory({
  eyebrow,
  label,
  section,
}: {
  eyebrow?: string;
  label: string;
  section: EditorialSection;
}) {
  const [story] = section.items;
  return (
    <div
      className={cn(
        "grid min-w-0 items-center gap-lg @min-[60rem]:gap-2xl",
        story?.imageUrl &&
          isSectionImage(story.imageUrl) &&
          "@min-[60rem]:grid-cols-[minmax(0,7fr)_minmax(0,5fr)]",
      )}
    >
      {story && <ArticleArtwork className="aspect-[3/2] @min-[60rem]:aspect-[6/5]" item={story} />}
      <header className="grid min-w-0 items-start gap-md wrap-anywhere">
        {eyebrow && <Eyebrow>{eyebrow}</Eyebrow>}
        <h2
          className="m-0 font-serif text-[clamp(2.5rem,5.3cqw,4.5rem)] leading-[1.05] font-normal tracking-tight"
          id={`${section.id}-heading`}
        >
          {section.title}
        </h2>
        {section.options?.description && (
          <p className="m-0 font-serif text-xl text-muted-foreground italic">
            {section.options.description}
          </p>
        )}
        {story?.body && (
          <p className="m-0 text-base leading-relaxed text-muted-foreground">{story.body}</p>
        )}
        {story && <EditorialReadLink item={story} label={label} />}
      </header>
    </div>
  );
}

function ArticleSummary({
  item,
  layout,
}: {
  item: EditorialItem;
  layout: "archive" | "issue" | "lead";
}) {
  const archive = layout === "archive";
  const lead = layout === "lead";
  const link = safeLink(item.url) && !getSocialWork(item.url);
  return (
    <div className="grid min-w-0 content-center items-start gap-xs wrap-anywhere @min-[60rem]:gap-sm">
      {item.value && <p className="m-0 font-mono text-xs text-muted-foreground">{item.value}</p>}
      <h3
        className={cn(
          "m-0 font-serif text-2xl leading-tight font-semibold tracking-tight",
          (lead || archive) && "@min-[60rem]:text-4xl",
        )}
      >
        {link && !archive ? (
          <a className="underline-offset-4 hover:underline" href={item.url}>
            {item.title}
          </a>
        ) : (
          item.title
        )}
      </h3>
      {item.body && (
        <p
          className={cn(
            "m-0 text-sm leading-relaxed text-muted-foreground",
            !archive && "font-serif text-base italic",
          )}
        >
          {item.body}
        </p>
      )}
    </div>
  );
}

function IssueIndex({ section }: { section: EditorialSection }) {
  return (
    <div className="grid min-w-0 gap-lg border-t border-border pt-lg">
      <header className="grid min-w-0 items-end gap-xs @min-[60rem]:grid-cols-[minmax(0,1fr)_auto]">
        <SectionHeading
          className="[&_h2]:font-serif [&_h2]:font-normal"
          id={`${section.id}-heading`}
          layout="responsive"
          level={2}
          title={section.title}
          variant="display-sm"
        />
        {section.options?.description && (
          <p className="m-0 text-base text-muted-foreground">{section.options.description}</p>
        )}
      </header>
      {section.items.length > 0 && (
        <ul className="m-0 grid min-w-0 list-none gap-lg p-0 @min-[60rem]:grid-cols-[minmax(0,1.7fr)_minmax(0,1fr)_minmax(0,1fr)] @min-[60rem]:gap-xl">
          {section.items.map((item, index) => {
            const lead = index === 0;
            return (
              <li className="min-w-0" key={item.id}>
                <article
                  className={cn(
                    "grid min-w-0 content-start items-center gap-md",
                    !lead &&
                      isSectionImage(item.imageUrl) &&
                      "grid-cols-[minmax(0,6.5rem)_minmax(0,1fr)] @min-[60rem]:grid-cols-1",
                  )}
                >
                  <ArticleArtwork
                    className={lead ? "aspect-[3/2]" : "aspect-square @min-[60rem]:aspect-[3/2]"}
                    item={item}
                  />
                  <ArticleSummary item={item} layout={lead ? "lead" : "issue"} />
                </article>
              </li>
            );
          })}
        </ul>
      )}
    </div>
  );
}

function StoryArchive({
  categories,
  eyebrow,
  labels,
  section,
}: {
  categories?: readonly string[];
  eyebrow?: string;
  labels: (typeof editorialLabels)[keyof typeof editorialLabels];
  section: EditorialSection;
}) {
  const [selected, setSelected] = useState<string | null>(null);
  const itemCategories = new Set(
    section.items.flatMap(({ value }) => (value?.trim() ? [value.trim()] : [])),
  );
  const declaredOrder = categories?.filter((category) => itemCategories.has(category)) ?? [];
  const filters = [...new Set([...declaredOrder, ...itemCategories])];
  const active = selected && itemCategories.has(selected) ? selected : null;
  const items = active
    ? section.items.filter(({ value }) => value?.trim() === active)
    : section.items;

  return (
    <div className="grid min-w-0 gap-lg @min-[60rem]:gap-xl">
      <SectionHeading
        className="[&_h2]:font-serif [&_h2]:font-normal"
        description={section.options?.description}
        eyebrow={eyebrow}
        id={`${section.id}-heading`}
        layout="responsive"
        level={2}
        title={section.title}
        variant="display-sm"
      />
      {filters.length > 0 && (
        <fieldset className="m-0 flex min-w-0 flex-wrap gap-s border-0 p-0">
          <legend className="sr-only">{labels.filter}</legend>
          <Chip label={labels.all} onClick={() => setSelected(null)} selected={active === null} />
          {filters.map((category) => (
            <Chip
              key={category}
              label={category}
              onClick={() => setSelected(category)}
              selected={active === category}
            />
          ))}
        </fieldset>
      )}
      {items.length > 0 && (
        <ul className="m-0 grid min-w-0 list-none p-0">
          {items.map((item) => (
            <li className="min-w-0" key={item.id}>
              <Card
                asChild
                className="grid min-w-0 grid-cols-[auto_minmax(0,1fr)] grid-rows-[auto_auto] items-center gap-x-md gap-y-xs rounded-none border-x-0 border-t-0 border-b border-border p-0 py-md @min-[60rem]:grid-cols-[auto_minmax(0,1fr)_auto] @min-[60rem]:grid-rows-1 @min-[60rem]:gap-x-xl"
                interaction="static"
                layout="plain"
                variant="ghost"
              >
                <article>
                  <ArticleArtwork
                    className="row-span-2 aspect-[4/5] w-[clamp(3.75rem,25cqw,5.5rem)] self-start @min-[60rem]:row-span-1 @min-[60rem]:aspect-[3/2] @min-[60rem]:w-48"
                    item={item}
                  />
                  <div className="col-start-2">
                    <ArticleSummary item={item} layout="archive" />
                  </div>
                  <div className="col-start-2 @min-[60rem]:col-start-3">
                    <EditorialReadLink distinguish item={item} label={labels.read} />
                  </div>
                </article>
              </Card>
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}

export function PostsEditorial({
  archiveCategories,
  eyebrow,
  language,
  layout,
  section,
}: {
  archiveCategories?: readonly string[];
  eyebrow?: string;
  language?: SectionProps["language"];
  layout: PostsEditorialLayout;
  section: EditorialSection;
}) {
  const labels = editorialLabels[language ?? "en"];
  return (
    <section
      aria-labelledby={`${section.id}-heading`}
      className="@container min-w-0 scroll-mt-24"
      data-posts-layout={layout}
      data-section-type="posts-grid"
      id={section.id}
    >
      {layout === "featured-article" && (
        <CoverStory eyebrow={eyebrow} label={labels.cover} section={section} />
      )}
      {layout === "issue-index" && <IssueIndex section={section} />}
      {layout === "filtered-index" && (
        <StoryArchive
          categories={archiveCategories}
          eyebrow={eyebrow}
          labels={labels}
          section={section}
        />
      )}
    </section>
  );
}
