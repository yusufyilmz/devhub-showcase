import { useId } from "react";

import { cn } from "cn";

import { Avatar, AvatarFallback, AvatarImage } from "../../../core/avatar";
import { isSectionImage } from "../../../display/media/section-image";
import { Eyebrow } from "../../../typography/Eyebrow";

export type ArticleContentBlock = {
  id: string;
  kind: "paragraph" | "pull-quote" | "heading";
  text: string;
};

export type ArticleContentSectionProps = {
  id?: string;
  eyebrow?: string;
  title: string;
  summary?: string;
  cover?: { src: string; alt: string };
  author?: {
    name: string;
    initials?: string;
    byline?: string;
    bylineImageSrc?: string;
    portraitSrc?: string;
    bio?: string;
  };
  blocks: readonly ArticleContentBlock[];
};

const blockPresentation = {
  heading: {
    className: "m-0 text-[1.625rem] leading-tight font-semibold @min-[64rem]:text-[2rem]",
    Tag: "h3",
  },
  paragraph: { className: "m-0 text-lg leading-[1.75] @min-[64rem]:text-[1.3125rem]", Tag: "p" },
  "pull-quote": {
    className:
      "m-0 border-s-2 border-foreground py-3.5 ps-[1.125rem] text-[1.75rem] leading-[1.12] tracking-tight italic @min-[64rem]:py-5 @min-[64rem]:ps-[1.875rem] @min-[64rem]:text-[2.5rem]",
    Tag: "blockquote",
  },
} as const;

export function ArticleAuthorAvatar({
  initials,
  src,
  className,
}: {
  initials?: string;
  src?: string;
  className?: string;
}) {
  return (
    <Avatar aria-hidden="true" className={className} size="lg">
      {isSectionImage(src) && <AvatarImage alt="" referrerPolicy="no-referrer" src={src} />}
      <AvatarFallback>{initials}</AvatarFallback>
    </Avatar>
  );
}

export function ArticleReadingBlocks({ blocks }: { blocks: readonly ArticleContentBlock[] }) {
  return blocks.map(({ id, kind, text }) => {
    const { Tag, className } = blockPresentation[kind];
    return (
      <Tag className={className} key={id}>
        {text}
      </Tag>
    );
  });
}

export function ArticleContentSection({
  id,
  eyebrow,
  title,
  summary,
  cover,
  author,
  blocks,
}: ArticleContentSectionProps) {
  const headingId = `${useId()}-article-content`;
  const image = cover && isSectionImage(cover.src) ? cover : undefined;
  const initials = author?.initials ?? author?.name.slice(0, 1);

  return (
    <article
      aria-labelledby={headingId}
      className="@container min-w-0 bg-background text-foreground"
      data-section-type="article-content"
      id={id}
    >
      <header
        className={cn(
          "mx-auto grid max-w-[90rem] min-w-0 gap-4 px-5 pt-7 @min-[64rem]:gap-x-11 @min-[64rem]:gap-y-7 @min-[64rem]:px-16 @min-[64rem]:py-12",
          image && "@min-[64rem]:grid-cols-[minmax(0,590fr)_minmax(0,678fr)]",
          image && author && "@min-[64rem]:grid-rows-[1fr_auto]",
        )}
      >
        <div className="grid min-w-0 content-center gap-3.5 wrap-anywhere @min-[64rem]:gap-7">
          {eyebrow && <Eyebrow>{eyebrow}</Eyebrow>}
          <h2
            className="m-0 font-serif text-[clamp(2.5rem,13.85cqi,3.25rem)] leading-none font-normal tracking-tight @min-[64rem]:text-[clamp(3.25rem,6.4cqi,5.75rem)]"
            id={headingId}
          >
            {title}
          </h2>
          {summary && (
            <p className="m-0 font-serif text-lg leading-[1.45] text-muted-foreground italic @min-[64rem]:text-[1.4375rem]">
              {summary}
            </p>
          )}
        </div>
        {image && (
          <div
            className={cn(
              "aspect-[335/240] overflow-hidden rounded-lg bg-muted @min-[64rem]:col-start-2 @min-[64rem]:row-start-1 @min-[64rem]:aspect-[678/530] @min-[64rem]:rounded-xl",
              author && "@min-[64rem]:row-span-2",
            )}
          >
            {/* biome-ignore lint/performance/noImgElement: This shared UI component displays consumer-provided media without a Next.js dependency. */}
            <img
              alt={image.alt}
              className="block size-full object-cover"
              loading="lazy"
              referrerPolicy="no-referrer"
              src={image.src}
            />
          </div>
        )}
        {author && (
          <div
            className={cn(
              "flex min-w-0 items-center gap-3",
              image && "@min-[64rem]:pb-[clamp(0rem,6cqi,5rem)]",
            )}
          >
            <ArticleAuthorAvatar initials={initials} src={author.bylineImageSrc} />
            <p className="m-0 text-[0.8125rem] leading-normal text-muted-foreground wrap-anywhere">
              {author.byline ?? author.name}
            </p>
          </div>
        )}
      </header>
      <div className="px-5 pt-8 pb-9 @min-[64rem]:px-20 @min-[64rem]:pt-16 @min-[64rem]:pb-[4.5rem]">
        <div className="mx-auto grid max-w-[42.5rem] min-w-0 gap-5 font-serif wrap-anywhere @min-[64rem]:gap-[1.625rem]">
          <ArticleReadingBlocks blocks={blocks} />
          {author && (author.bio || author.portraitSrc) && (
            <footer className="flex min-w-0 items-center gap-4 pt-6">
              <ArticleAuthorAvatar
                className="size-16"
                initials={initials}
                src={author.portraitSrc}
              />
              <div className="grid min-w-0 gap-0.5">
                <p className="m-0 text-[1.0625rem] leading-normal font-semibold">{author.name}</p>
                {author.bio && (
                  <p className="m-0 font-sans text-sm leading-normal text-muted-foreground">
                    {author.bio}
                  </p>
                )}
              </div>
            </footer>
          )}
        </div>
      </div>
    </article>
  );
}
