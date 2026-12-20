"use client";

import "./library-picker.css";

import { useId, useRef, useState } from "react";

import { Button } from "../../actions/button";
import { Card } from "../../cards/card";
import { cn } from "../../styles/cn";
import { CatalogPicker } from "../catalog-picker";
import type { LibraryPickerProps } from "./types";

/** Filter and preview supplied items, or show an unfiltered editor list. */
export function LibraryPicker(props: LibraryPickerProps) {
  const { className, initialSelection, items, resultsLabel } = props;
  const editor = props.mode === "editor";
  const [selected, setSelected] = useState(initialSelection ?? items[0]?.id);
  const [query, setQuery] = useState("");
  const panelId = useId();
  const panelRef = useRef<HTMLElement>(null);
  const active = items.find((item) => item.id === selected) ?? items[0];
  const search = editor ? "" : query.trim().toLocaleLowerCase();
  const visibleItems = !search
    ? items
    : items.filter(({ title, description }) =>
        `${title} ${description ?? ""}`.toLocaleLowerCase().includes(search),
      );
  const buttons = visibleItems.map((item) => (
    <Button
      aria-controls={panelId}
      aria-pressed={active?.id === item.id}
      className={
        editor
          ? "h-auto min-w-0 justify-start gap-2 rounded-lg px-2 py-1.5 text-start whitespace-normal aria-pressed:border-primary/25 aria-pressed:bg-primary/10"
          : undefined
      }
      key={item.id}
      onClick={(event) => {
        setSelected(item.id);
        if (event.detail > 0 && window.matchMedia?.("(max-width: 700px)").matches) {
          panelRef.current?.scrollIntoView({ block: "nearest" });
        }
      }}
      type="button"
      variant="ghost"
    >
      {item.thumbnail && (
        <div
          aria-hidden="true"
          className={
            editor
              ? "h-10 w-16 shrink-0 overflow-hidden rounded-sm bg-muted"
              : "library-picker-thumbnail"
          }
        >
          {item.thumbnail}
        </div>
      )}
      <span>
        <strong>{item.title}</strong> {item.description && <small>{item.description}</small>}
      </span>
    </Button>
  ));
  if (!editor) {
    return (
      <Card asChild className={cn("library-picker", className)} interaction="static" layout="plain">
        <CatalogPicker
          emptyMessage={props.emptyMessage}
          filterLabel={props.filterLabel}
          footer={props.footer && <div className="library-picker-footer">{props.footer}</div>}
          onQueryChange={setQuery}
          preview={
            active && (
              <div className="library-picker-preview-content" key={active.id}>
                {active.content}
              </div>
            )
          }
          previewHeader={
            props.previewTitle && (
              <div className="library-picker-preview-bar">
                <span aria-hidden="true">
                  <i />
                  <i />
                  <i />
                </span>
                <span>{props.previewTitle}</span>
              </div>
            )
          }
          previewProps={{
            "aria-label": active?.previewLabel ?? active?.title,
            className: "library-picker-preview",
            id: panelId,
            ref: panelRef,
          }}
          query={query}
          resultsLabel={resultsLabel}
          showClearFilter={false}
          state={buttons.length ? "results" : "empty"}
        >
          <div className="library-picker-scroll">{buttons}</div>
        </CatalogPicker>
      </Card>
    );
  }

  return (
    <Card
      className={cn(
        "grid min-w-0 items-start gap-4 p-3 md:grid-cols-[minmax(10rem,13rem)_minmax(0,1fr)] md:gap-5 md:p-4",
        className,
      )}
      interaction="static"
      layout="plain"
    >
      <div className="min-w-0 self-start">
        <fieldset className="grid min-w-0 border-0 p-0">
          <legend className="mb-2 px-2 text-sm font-semibold">{resultsLabel}</legend>
          <div className="grid min-w-0 gap-1 p-1">{buttons}</div>
        </fieldset>
      </div>
      {active && (
        <section
          aria-label={active.previewLabel ?? active.title}
          className="min-w-0"
          id={panelId}
          ref={panelRef}
        >
          <div className="min-w-0" key={active.id}>
            {active.content}
          </div>
        </section>
      )}
    </Card>
  );
}
