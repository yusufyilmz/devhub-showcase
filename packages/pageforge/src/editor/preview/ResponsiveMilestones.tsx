"use client";

import type { ReactNode } from "react";

import type { PageForgeSectionNode } from "@internal/types/page";
import { TimelineItem } from "@mydevstudio/ui/timeline";

import { useVisibleEntries } from "./useVisibleEntries";
import { visibilityClasses } from "./visibility";

type Milestone = Pick<PageForgeSectionNode, "id" | "visibility"> & { current: boolean };

// Only the marker changes on resize. Keep the same list items, content and anchors.
export function ResponsiveMilestones({
  children,
  milestones,
}: {
  children: ReactNode[];
  milestones: Milestone[];
}) {
  const first = useVisibleEntries(milestones.filter((item) => item.current))[0];
  return milestones.map(({ id, visibility }, index) => (
    <TimelineItem
      className={visibilityClasses(undefined, visibility)}
      current={first?.id === id}
      key={id}
    >
      {children[index]}
    </TimelineItem>
  ));
}
