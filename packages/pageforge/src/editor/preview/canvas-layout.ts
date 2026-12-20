import type { ReactNode } from "react";

import type { PageForgePageDraft, PageForgeSectionNode } from "@internal/types/page";

type Row = PageForgePageDraft["document"]["groups"][number];
type Group = Extract<PageForgeSectionNode, { kind: "group" }>;
export type BlockTools = {
  selected?: string;
  block: (node: Exclude<PageForgeSectionNode, Group>) => ReactNode;
  split: (group: Group, percent: number) => ReactNode;
};
export type CanvasTools = {
  selected?: string;
  section?: (id: string) => ReactNode;
  row?: (group: Row) => ReactNode;
  blocks?: BlockTools;
};
