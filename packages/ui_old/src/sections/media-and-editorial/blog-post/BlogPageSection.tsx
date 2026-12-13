/** biome-ignore-all lint/complexity/noExcessiveCognitiveComplexity: todo*/

import { cn } from "cn";

import { SectionHeading } from "../../../typography/section-heading/SectionHeading";
import { presenterStyles, sectionPresentationClassName } from "../../styles";
import type { SectionProps } from "../../types";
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
  if (!split && section.renderer !== "cards") {
    if (!section.visible || (!section.items.length && !section.options?.description)) return null;
    return (
      <section
        aria-labelledby={`${section.id}-heading`}
        className={sectionPresentationClassName(
          section.composition ?? "blog-page",
          "blog-page",
          "posts",
        )}
        data-alignment={section.options?.alignment ?? "left"}
        data-columns={section.options?.columns ?? 3}
        data-section-type="blog-page"
        id={section.id}
      >
        <h2 id={`${section.id}-heading`}>{section.title}</h2>
        {section.options?.description && (
          <p className={presenterStyles.element8}>{section.options.description}</p>
        )}
        <SectionPostsView {...props} type="blog-page" />
      </section>
    );
  }
  if (!section.visible || (!section.items.length && !description)) return null;

  const [featured, ...posts] = section.items;
  const headingId = `${section.id}-heading`;
  const archiveHeadingId = `${section.id}-archive-heading`;
  return (
    <section
      aria-labelledby={headingId}
      className="@container grid min-w-0 scroll-mt-24 gap-lg border-t border-border/70 py-xl"
      data-section-layout={layout}
      data-section-type="blog-page"
      id={section.id}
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
              <section
                aria-labelledby={archiveHeadingId}
                className="grid min-w-0 content-start gap-md"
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
              </section>
            ) : (
              <Posts language={language} section={{ ...section, items: posts }} />
            ))}
        </div>
      )}
    </section>
  );
}
