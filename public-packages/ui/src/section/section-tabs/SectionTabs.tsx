import "../section-views.css";

import { ContentTabs } from "../../navigation/tabs";
import { sectionElementsStyles } from "../styles";
import type { SectionTabsOptions } from "../types";

export function SectionTabs({ items, label, sectionId }: SectionTabsOptions) {
  return (
    <ContentTabs
      className={sectionElementsStyles.tabs}
      id={sectionId}
      items={items.map((item) => ({ ...item, heading: item.title }))}
      label={label}
    />
  );
}
