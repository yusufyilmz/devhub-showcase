"use client";

import { Tag } from "./Tag";
import type { TagProps } from "./types";

/** Existing Chip callers retain the selected default and compact spacing. */
export function Chip({ selected = true, ...props }: TagProps & { label: string }) {
  return <Tag className="py-0.5 text-sm" selected={selected} size="m" {...props} />;
}
