import { cn } from "cn";

import { Section } from "../../section/section";
import { SectionHeading } from "../../section/section-heading";
import { CollectionFrame } from "../CollectionFrame";
import type { SectionProps } from "../types";
import { PostPreview } from "./PostPreview";
import { Posts } from "./Posts";
import { SectionPostsView } from "./SectionPostsView";

const earlierStories = {
  en: "Earlier stories",
  es: "Artículos anteriores",
  tr: "Önceki yazılar",
};

export function BlogPageSection(props: SectionProps) {
  const { section, language } = props;
  const { alignment, description, layout } = section.options ?? {};
  const split = layout === "blog-featured";
  if (!section.visible || (!section.items.length && !section.options?.description)) return null;
  if (!split && section.renderer !== "cards") {
    return (
      <CollectionFrame section={section} type="blog-page" view="posts">
        <SectionPostsView {...props} type="blog-page" />
      </CollectionFrame>
    );
  }

  const [featured, ...posts] = section.items;
  const headingId = `${section.id}-heading`;
  const archiveHeadingId = `${section.id}-archive-heading`;
  return (
    <Section
      aria-labelledby={headingId}
      className="@container grid min-w-0 scroll-mt-24 gap-lg border-t border-border/70 py-xl"
      data-section-layout={layout}
      data-section-type="blog-page"
      id={section.id}
      layout="custom"
    >
      <header
        className={cn(
          "grid min-w-0 gap-s",
          alignment === "center" && "justify-items-center text-center",
          alignment === "right" && "justify-items-end text-end",
        )}
      >
        <h2
          className={cn(
            "m-0 text-balance text-3xl tracking-tight wrap-anywhere @lg:text-5xl",
            split ? "font-serif font-normal" : "font-semibold",
          )}
          id={headingId}
        >
          {section.title}
        </h2>
        {description && (
          <p className="m-0 max-w-prose text-base leading-relaxed text-muted-foreground">
            {description}
          </p>
        )}
      </header>
      {featured && (
        <div
          className={cn(
            "grid min-w-0 gap-lg",
            split && posts.length > 0 && "@4xl:grid-cols-[minmax(0,3fr)_minmax(0,2fr)]",
          )}
        >
          <PostPreview item={featured} language={language} variant={split ? "card" : "featured"} />
          {posts.length > 0 &&
            (split ? (
              <Section
                aria-labelledby={archiveHeadingId}
                className="grid min-w-0 content-start gap-md"
                layout="custom"
              >
                <SectionHeading
                  className="[&_h3]:text-lg"
                  id={archiveHeadingId}
                  level={3}
                  title={earlierStories[language ?? "en"]}
                />
                <ul className="m-0 grid min-w-0 list-none gap-md p-0">
                  {posts.map((item) => (
                    <li className="@container min-w-0" key={item.id}>
                      <PostPreview headingLevel={4} item={item} language={language} variant="row" />
                    </li>
                  ))}
                </ul>
              </Section>
            ) : (
              <Posts language={language} section={{ ...section, items: posts }} />
            ))}
        </div>
      )}
    </Section>
  );
}
