import type { SpecialViewOptions } from "../../types";
import { Posts } from "./Posts";

/** Posts section: the published blog posts list. */
export function SectionPostsView({ section, language }: SpecialViewOptions) {
  return <Posts language={language} section={section} />;
}
