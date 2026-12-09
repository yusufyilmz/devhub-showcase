import { useId } from "react";

import { Eyebrow } from "../../../typography/Eyebrow";
import {
  ArticleAuthorAvatar,
  type ArticleContentBlock,
  type ArticleContentSectionProps,
  ArticleReadingBlocks,
} from "../article-content/ArticleContentSection";
import { BlogPostCover, type BlogPostCoverOptions } from "./BlogPostCover";
import { PostBody } from "./Post";
import type { PostOptions } from "./types";

export type BlogPostProps = PostOptions & {
  id?: string;
  summary?: string;
  showCover?: boolean;
  author?: ArticleContentSectionProps["author"];
  blocks?: readonly ArticleContentBlock[];
  cover?: BlogPostCoverOptions;
};

export function BlogPost({
  id,
  item,
  language,
  summary,
  author,
  blocks,
  cover,
  showCover = true,
}: BlogPostProps) {
  const headingId = `${useId()}-blog-post`;
  const initials = author?.initials ?? author?.name.slice(0, 1);
  const media =
    cover ??
    (item.imageUrl ? { alt: item.title, kind: "image" as const, src: item.imageUrl } : undefined);

  return (
    <article
      aria-labelledby={headingId}
      className="@container min-w-0 bg-background text-foreground"
      data-section-type="blog-post"
      id={id}
    >
      <div className="bg-[radial-gradient(ellipse_40rem_20rem_at_top,color-mix(in_srgb,var(--primary)_18%,transparent),transparent)] px-5 py-7 @min-[64rem]:py-16">
        <div className="mx-auto grid max-w-[42.5rem] min-w-0 gap-6 wrap-anywhere @min-[64rem]:gap-10">
          <header className="grid min-w-0 gap-3 @min-[64rem]:-order-2 @min-[64rem]:gap-4">
            {item.value && <Eyebrow className="text-primary">{item.value}</Eyebrow>}
            <h2
              className="m-0 max-w-[15ch] text-[clamp(2rem,8.5cqi,3.75rem)] leading-[1.02] font-semibold tracking-[-0.03em]"
              id={headingId}
            >
              {item.title}
            </h2>
            {summary && (
              <p className="m-0 text-base leading-normal text-muted-foreground @min-[64rem]:text-xl">
                {summary}
              </p>
            )}
          </header>
          {showCover && media && <BlogPostCover cover={media} title={item.title} />}
          {author ? (
            <div className="-mt-3 flex items-center gap-2 text-sm text-muted-foreground @min-[64rem]:-order-1 @min-[64rem]:-mt-6">
              <ArticleAuthorAvatar
                className="size-8"
                initials={initials}
                src={author.bylineImageSrc}
              />
              <p className="m-0">{author.byline ?? author.name}</p>
            </div>
          ) : (
            item.period && (
              <p className="m-0 -mt-3 text-sm text-muted-foreground @min-[64rem]:-order-1 @min-[64rem]:-mt-6">
                {item.period}
              </p>
            )
          )}
          <div className="grid min-w-0 gap-5 font-serif leading-[1.75] [&_a]:underline [&_pre]:overflow-x-auto [&_ul]:list-disc [&_ul]:ps-md">
            {blocks ? (
              <ArticleReadingBlocks blocks={blocks} />
            ) : (
              <PostBody item={item} language={language} />
            )}
          </div>
          {author?.bio && (
            <footer className="flex items-center gap-3">
              <ArticleAuthorAvatar initials={initials} src={author.portraitSrc} />
              <div className="grid gap-1">
                <p className="m-0 font-semibold">{author.name}</p>
                <p className="m-0 text-sm text-muted-foreground">{author.bio}</p>
              </div>
            </footer>
          )}
        </div>
      </div>
    </article>
  );
}
