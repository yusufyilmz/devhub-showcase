"use client";

import type { ReactNode } from "react";

import { TimelineItem } from "../../collections/timeline";
import { useVisibleEntries } from "./useVisibleEntries";
import { type Visibility, visibilityClasses } from "./visibility";

export type Milestone = { id: string; visibility?: Visibility; current?: boolean };

// Only the marker changes on resize. Keep the same list items, content and anchors.
export function ResponsiveMilestones({
  children,
  milestones,
}: {
  children: ReactNode[];
  milestones: readonly Milestone[];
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
