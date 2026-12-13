import type { CSSProperties } from "react";

import { ItemCollections } from "../../../display/collection-view/ItemCollections";
import type { SectionProps } from "../../types";
import { PostPreview } from "./PostPreview";

export function Posts(props: SectionProps) {
  const { section, language } = props;
  if (!section.visible || !section.items.length) return null;
  if (section.renderer !== "cards" && section.renderer !== "gallery") {
    return <ItemCollections {...props} />;
  }

  const columns = Math.min(section.options?.columns ?? 2, section.items.length);
  return (
    <div className="@container">
      <ul
        aria-label={section.title}
        className="m-0 grid min-w-0 list-none gap-lg p-0 @2xl:grid-cols-[repeat(var(--post-columns),minmax(0,1fr))] [&>li]:m-0 [&>li]:p-0"
        style={{ "--post-columns": columns } as CSSProperties}
      >
        {section.items.map((item) => (
          <li className="min-w-0" key={item.id}>
            <PostPreview item={item} language={language} />
          </li>
        ))}
      </ul>
    </div>
  );
}
