"use client";

import { type ReactNode, useId, useRef, useState } from "react";

import { Button } from "@shared/ui/button";
import { Card } from "@shared/ui/card";
import { CatalogPicker } from "@shared/ui/catalog-picker";

export type LibraryPickerOptions = {
  items: {
    id: string;
    title: string;
    description?: string;
    content: ReactNode;
    thumbnail?: ReactNode;
  }[];
  initialSelection?: string;
  mode?: "examples" | "editor";
};

export function LibraryPicker({
  items,
  initialSelection,
  mode = "examples",
}: LibraryPickerOptions) {
  const editor = mode === "editor";
  const [selected, setSelected] = useState(initialSelection ?? items[0]?.id);
  const [query, setQuery] = useState("");
  const panelId = useId();
  const panelRef = useRef<HTMLElement>(null);
  const active = items.find((item) => item.id === selected) ?? items[0];
  const search = query.trim().toLocaleLowerCase();
  const visibleItems = items.filter(({ title, description }) =>
    `${title} ${description ?? ""}`.toLocaleLowerCase().includes(search),
  );
  const buttons = visibleItems.map((item) => (
    <Button
      aria-controls={panelId}
      aria-label={item.title}
      aria-pressed={active?.id === item.id}
      className={
        editor
          ? "h-auto min-w-0 justify-start gap-2 rounded-lg px-2 py-1.5 text-start whitespace-normal aria-pressed:border-primary/25 aria-pressed:bg-primary/10"
          : undefined
      }
      key={item.id}
      onClick={(event) => {
        setSelected(item.id);
        if (event.detail > 0 && window.matchMedia("(max-width: 700px)").matches) {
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
              ? "h-10 w-16 shrink-0 overflow-hidden rounded-sm bg-muted [&_.section-catalog-preview]:h-[100px] [&_.section-catalog-preview]:w-[160px] [&_.section-catalog-preview]:origin-top-left [&_.section-catalog-preview]:scale-[0.4]"
              : "home-library-thumbnail"
          }
        >
          {item.thumbnail}
        </div>
      )}
      <span>
        <strong>{item.title}</strong>
        {item.description && <small>{item.description}</small>}
      </span>
    </Button>
  ));
  if (!editor) {
    return (
      <Card asChild className="home-library-demo" interaction="static" layout="plain">
        <CatalogPicker
          emptyMessage="No examples match your search."
          filterLabel="Filter live section examples"
          footer={
            <p className="home-sample-note">
              Fictional content. These are the same section renderers used in portfolios.
            </p>
          }
          onQueryChange={setQuery}
          preview={
            active && (
              <div className="home-library-preview-content" key={active.id}>
                {active.content}
              </div>
            )
          }
          previewHeader={
            <div className="home-library-preview-bar">
              <span>
                <i />
                <i />
                <i />
              </span>
              <span>LIVE SECTION PREVIEW</span>
            </div>
          }
          previewProps={{
            "aria-label": active && `${active.title} section example`,
            className: "home-library-preview",
            id: panelId,
            ref: panelRef,
          }}
          query={query}
          resultsLabel="Section examples"
          showClearFilter={false}
          state={buttons.length ? "results" : "empty"}
        >
          <div className="home-library-scroll">{buttons}</div>
        </CatalogPicker>
      </Card>
    );
  }

  return (
    <Card
      className="grid min-w-0 items-start gap-4 p-3 md:grid-cols-[minmax(10rem,13rem)_minmax(0,1fr)] md:gap-5 md:p-4"
      interaction="static"
      layout="plain"
    >
      <div className="min-w-0 self-start">
        <fieldset className="grid min-w-0 border-0 p-0">
          <legend className="mb-2 px-2 text-sm font-semibold">Preview sections</legend>
          <div className="grid min-w-0 gap-1 p-1">{buttons}</div>
        </fieldset>
      </div>
      {active && (
        <section
          aria-label={`${active.title} section settings`}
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
