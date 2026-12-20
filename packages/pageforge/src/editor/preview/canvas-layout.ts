import type { CSSProperties, ReactNode } from "react";

import type { PageForgePageDraft, PageForgeSectionNode } from "@internal/types/page";

type Row = PageForgePageDraft["document"]["groups"][number];
type Group = Extract<PageForgeSectionNode, { kind: "group" }>;
export type BlockTools = {
  selected?: string;
  block: (node: Exclude<PageForgeSectionNode, Group>) => ReactNode;
  split: (group: Group, percent: number) => ReactNode;
};
export type CanvasTools = {
  section?: (id: string) => ReactNode;
  row?: (group: Row) => ReactNode;
  blocks?: BlockTools;
};

export function columns(left: number) {
  return `minmax(0,${left}fr) minmax(0,${100 - left}fr)`;
}
export function splitStyle(
  left: number,
  gap: string,
): CSSProperties & { "--columns": string; "--track-gap": string } {
  return { "--columns": columns(left), "--track-gap": gap, gap };
}
