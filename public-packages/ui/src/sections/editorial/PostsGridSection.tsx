import { CollectionFrame } from "../core/CollectionFrame";
import type { SectionProps } from "../types";
import { PostsEditorial, type PostsEditorialLayout } from "./PostsEditorial";
import { SectionPostsView } from "./SectionPostsView";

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
    <CollectionFrame section={section} type="posts-grid" view="posts">
      <SectionPostsView {...props} type="posts-grid" />
    </CollectionFrame>
  );
}
