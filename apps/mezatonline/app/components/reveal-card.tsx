"use client";

import { type ReactNode, useId, useRef, useState } from "react";

import { cn } from "cn";

import { Button } from "./button";
import { Card } from "./card";

export type RevealCardLabels = {
  fullDetails: string;
  hideDetails: string;
  hoverDetails: string;
  keyboardDetails: string;
  showDetails: string;
  tapClose: string;
  tapDetails: string;
};

const defaultLabels: RevealCardLabels = {
  fullDetails: "Full details",
  hideDetails: "Hide details for",
  hoverDetails: "Hover to explore",
  keyboardDetails: "Show details",
  showDetails: "Show details for",
  tapClose: "Tap to close",
  tapDetails: "Tap for details",
};

export function RevealCard({
  brief,
  children,
  className,
  heading,
  id,
  labels = defaultLabels,
  hideToggle = false,
  pinOnDetailsClick = false,
  title,
}: {
  brief?: ReactNode;
  children: ReactNode;
  className?: string;
  heading: ReactNode;
  hideToggle?: boolean;
  id?: string;
  labels?: RevealCardLabels;
  pinOnDetailsClick?: boolean;
  title: string;
}) {
  const [expanded, setExpanded] = useState(false);
  const pinned = useRef(false);
  const pointerIntent = useRef<boolean | null>(null);
  const detailsId = useId();

  return (
    <Card
      className={cn(
        "group reveal-card relative gap-0 overflow-hidden rounded-xl border border-[color-mix(in_srgb,var(--foreground)_22%,var(--border))] bg-card py-0",
        "shadow-[inset_0_1px_0_color-mix(in_srgb,var(--card-foreground)_8%,transparent)]",
        "motion-safe:transition-colors motion-safe:duration-500",
        "hover:border-[color-mix(in_srgb,var(--primary)_60%,transparent)] hover:shadow-md motion-safe:hover:-translate-y-0.5",
        "focus-within:border-[color-mix(in_srgb,var(--primary)_60%,transparent)] focus-within:shadow-md motion-safe:focus-within:-translate-y-0.5",
        "has-[[data-expanded=true]]:border-[color-mix(in_srgb,var(--primary)_60%,transparent)]",
        className,
      )}
      data-slot="card"
    >
      <article
        className={cn(
          "relative m-0 w-full min-w-0 px-4 py-6 wrap-anywhere sm:py-8",
          "data-[expanded=true]:[&_.reveal-preview]:mt-0 data-[expanded=true]:[&_.reveal-preview]:grid-rows-[0fr] data-[expanded=true]:[&_.reveal-preview]:opacity-0",
          "data-[expanded=true]:[&_.reveal-details]:visible data-[expanded=true]:[&_.reveal-details]:mt-3 data-[expanded=true]:[&_.reveal-details]:grid-rows-[1fr] data-[expanded=true]:[&_.reveal-details]:opacity-100",
        )}
        data-expanded={expanded ? "true" : "false"}
        id={id}
        onBlurCapture={(event) => {
          if (
            !pinned.current &&
            !event.currentTarget.contains(event.relatedTarget as Node | null)
          ) {
            setExpanded(false);
          }
        }}
        onFocusCapture={() => {
          if (pointerIntent.current === null) {
            setExpanded(true);
          }
        }}
        onKeyDown={(event) => {
          if (event.key === "Escape") {
            pinned.current = false;
            event.currentTarget.querySelector<HTMLButtonElement>(".reveal-toggle")?.focus();
            setExpanded(false);
          }
        }}
        onPointerEnter={(event) => {
          if (
            event.pointerType === "mouse" &&
            (typeof window.matchMedia !== "function" || window.matchMedia("(hover: hover)").matches)
          ) {
            setExpanded(true);
          }
        }}
        onPointerLeave={(event) => {
          if (!pinned.current && !event.currentTarget.contains(document.activeElement)) {
            setExpanded(false);
          }
        }}
        tabIndex={hideToggle ? 0 : undefined}
      >
        <div className="reveal-heading [&_h3]:font-display [&_h3]:text-2xl [&_h3]:leading-tight [&_h3]:tracking-tight sm:[&_h3]:text-[1.65rem]">
          {heading}
        </div>
        {brief ? (
          <div
            aria-hidden={expanded}
            className="reveal-preview mt-3.5 grid grid-rows-[1fr] opacity-100 transition-[grid-template-rows,margin-top,opacity] duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] motion-reduce:transition-none [&>_p]:min-h-0"
          >
            <p className="reveal-brief line-clamp-2 text-sm leading-relaxed text-muted-foreground">
              {brief}
            </p>
          </div>
        ) : null}
        {hideToggle ? null : (
          <Button
            aria-controls={detailsId}
            aria-expanded={expanded}
            aria-label={`${expanded ? labels.hideDetails : labels.showDetails} ${title}`}
            className="reveal-toggle mt-4 h-auto min-h-9 gap-2 px-3 text-xs text-foreground focus-visible:[&_.reveal-hint-desktop]:hidden focus-visible:[&_.reveal-hint-keyboard]:inline focus-visible:[&_.reveal-hint-touch]:hidden"
            onClick={() => {
              const next = pointerIntent.current ?? !pinned.current;
              pointerIntent.current = null;
              pinned.current = next;
              setExpanded(next);
            }}
            onPointerCancel={() => {
              pointerIntent.current = null;
            }}
            onPointerDown={() => {
              pointerIntent.current = !pinned.current;
            }}
            type="button"
            variant="ghost"
          >
            <span className="reveal-hint-desktop [@media(hover:none),(pointer:coarse)]:hidden">
              {expanded ? labels.fullDetails : labels.hoverDetails}
            </span>
            <span className="reveal-hint-touch hidden [@media(hover:none),(pointer:coarse)]:inline">
              {expanded ? labels.tapClose : labels.tapDetails}
            </span>
            <span className="reveal-hint-keyboard hidden">
              {expanded ? labels.fullDetails : labels.keyboardDetails}
            </span>
            <span
              aria-hidden="true"
              className="reveal-chevron text-base leading-none motion-safe:transition-transform group-aria-expanded/button:rotate-90"
            >
              ↗
            </span>
          </Button>
        )}
        <div
          aria-hidden={!expanded}
          className="reveal-details invisible mt-0 grid grid-rows-[0fr] opacity-0 transition-[grid-template-rows,margin-top,opacity,visibility] duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] motion-reduce:transition-none"
          id={detailsId}
          inert={!expanded}
          onClickCapture={
            pinOnDetailsClick
              ? (event) => {
                  if (
                    event.target instanceof Element &&
                    event.target.closest("button, a, input, select, textarea")
                  ) {
                    pinned.current = true;
                  }
                }
              : undefined
          }
        >
          <div className="reveal-details-inner min-h-0 overflow-hidden">{children}</div>
        </div>
      </article>
    </Card>
  );
}
