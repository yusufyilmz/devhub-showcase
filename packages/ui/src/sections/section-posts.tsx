import { Posts } from "./blog-page-section/Posts";
import type { SpecialViewOptions } from "./section-presentation-types";

/** Posts section: the published blog posts list. */
export function SectionPostsView({ section, language }: SpecialViewOptions) {
  return <Posts language={language} section={section} />;
}
