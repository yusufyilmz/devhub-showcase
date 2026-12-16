import { SectionPostsView } from "../blog-post/SectionPostsView";
import { CollectionFrame } from "../frame/CollectionFrame";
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
    <CollectionFrame section={section} type="posts-grid">
      <SectionPostsView {...props} type="posts-grid" />
    </CollectionFrame>
  );
}
