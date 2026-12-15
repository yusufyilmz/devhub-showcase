import type { ComponentProps } from "react";

import { ChevronLeft, ChevronRight } from "lucide-react";

import { cn } from "@shared/theme/cn";

import { Button } from "../../actions/button";

export type PaginationProps = Omit<ComponentProps<"nav">, "onChange"> & {
  /** Current page, starting at 1. */
  page: number;
  pageCount: number;
  onPageChange?: (page: number) => void;
  /** `narrow` drops the page numbers and shows "Page x of y". */
  viewport?: "wide" | "narrow";
  previousLabel?: string;
  nextLabel?: string;
};

type PageItem = number | string;

/** Keep the first and last page, the current page and its neighbours; mark skipped ranges. */
function pageItems(page: number, count: number): PageItem[] {
  const pages = [1, count, page - 1, page, page + 1].filter((n) => n >= 1 && n <= count);
  const unique = [...new Set(pages)].sort((a, b) => a - b);
  const items: PageItem[] = [];
  unique.forEach((current, index) => {
    const previous = unique[index - 1];
    if (previous !== undefined && current - previous > 1) items.push(`gap-${current}`);
    items.push(current);
  });
  return items;
}

/** Move through pages of results with previous and next controls and page numbers. */
export function Pagination({
  className,
  page,
  pageCount,
  onPageChange,
  viewport = "wide",
  previousLabel = "Previous",
  nextLabel = "Next",
  "aria-label": ariaLabel = "Pagination",
  ...props
}: PaginationProps) {
  const last = Math.max(1, pageCount);
  const current = Math.min(Math.max(1, page), last);
  const goTo = (target: number) => {
    if (target !== current && target >= 1 && target <= last) onPageChange?.(target);
  };

  return (
    <nav
      aria-label={ariaLabel}
      className={cn("flex flex-wrap items-center justify-center gap-xs", className)}
      data-slot="pagination"
      data-viewport={viewport}
      {...props}
    >
      <Button
        aria-label={viewport === "narrow" ? previousLabel : undefined}
        className="h-8"
        disabled={current <= 1}
        onClick={() => goTo(current - 1)}
        size="sm"
        variant="ghost"
      >
        <ChevronLeft aria-hidden="true" />
        {viewport === "narrow" ? null : previousLabel}
      </Button>

      {viewport === "narrow" ? (
        <span aria-live="polite" className="px-s text-sm text-muted-foreground">
          Page {current} of {last}
        </span>
      ) : (
        pageItems(current, last).map((item) =>
          typeof item === "number" ? (
            <Button
              aria-current={item === current ? "page" : undefined}
              className="size-8"
              key={item}
              onClick={() => goTo(item)}
              size="icon-sm"
              variant={item === current ? "outline" : "ghost"}
            >
              {item}
            </Button>
          ) : (
            <span aria-hidden="true" className="px-xs text-sm text-muted-foreground" key={item}>
              …
            </span>
          ),
        )
      )}

      <Button
        aria-label={viewport === "narrow" ? nextLabel : undefined}
        className="h-8"
        disabled={current >= last}
        onClick={() => goTo(current + 1)}
        size="sm"
        variant="ghost"
      >
        {viewport === "narrow" ? null : nextLabel}
        <ChevronRight aria-hidden="true" />
      </Button>
    </nav>
  );
}
