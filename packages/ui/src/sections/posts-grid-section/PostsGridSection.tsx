import { SectionPostsView } from "../blog-page-section/SectionPostsView";
import { presenterStyles, sectionPresentationClassName } from "../styles";
import type { SectionProps } from "../types";
import { PostsEditorial, type PostsEditorialLayout } from "./PostsEditorial";

export function PostsGridSection(
  props: SectionProps & {
    archiveCategories?: readonly string[];
    eyebrow?: string;
    layout?: PostsEditorialLayout;
  },
) {
  const { archiveCategories, eyebrow, language, layout, section } = props;
  if (!section.visible || (!section.items.length && !section.options?.description)) return null;
  if (layout)
    return (
      <PostsEditorial
        archiveCategories={archiveCategories}
        eyebrow={eyebrow}
        language={language}
        layout={layout}
        section={section}
      />
    );
  return (
    <section
      aria-labelledby={`${section.id}-heading`}
      className={sectionPresentationClassName(
        section.composition ?? "posts-grid",
        "posts-grid",
        "posts",
      )}
      data-alignment={section.options?.alignment ?? "left"}
      data-columns={section.options?.columns ?? 3}
      data-section-type="posts-grid"
      id={section.id}
    >
      <h2 id={`${section.id}-heading`}>{section.title}</h2>
      {section.options?.description && (
        <p className={presenterStyles.element8}>{section.options.description}</p>
      )}
      <SectionPostsView {...props} type="posts-grid" />
    </section>
  );
}
