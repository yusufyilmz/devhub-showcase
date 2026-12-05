import type { ReactNode } from "react";

import { authorableSections } from "@shared/config";

import { SectionCollectionView } from "./section-collection";
import { SectionContactView } from "./section-contact";
import { SectionDashboardView } from "./section-dashboard";
import { SectionMapView } from "./section-map";
import { SectionNewsletterView } from "./section-newsletter";
import { SectionPostsView } from "./section-posts";
import type { SpecialViewOptions } from "./section-presentation-types";

/** Picks the view component for a section type. Each view lives in its own section-*.tsx file. */
export function SpecialView(props: SpecialViewOptions): ReactNode {
  switch (authorableSections[props.type].view) {
    case "contact":
      return <SectionContactView {...props} />;
    case "map":
      return <SectionMapView {...props} />;
    case "posts":
      return <SectionPostsView {...props} />;
    case "dashboard":
      return <SectionDashboardView {...props} />;
    case "newsletter":
      return <SectionNewsletterView {...props} />;
    case "heading":
      return null;
    default:
      return <SectionCollectionView {...props} />;
  }
}
