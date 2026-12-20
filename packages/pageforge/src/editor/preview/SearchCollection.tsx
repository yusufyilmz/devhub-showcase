"use client";

import { type ReactNode, useRef, useState } from "react";

import { getMessages } from "@internal/config/i18n";
import type { PageForgeSectionNode } from "@internal/types/page";
import { Button } from "@mydevstudio/ui/button";
import { Chip } from "@mydevstudio/ui/chip";
import { SearchBar } from "@mydevstudio/ui/search-bar";
import { SelectField, SelectItem } from "@mydevstudio/ui/select";

import type { SearchLayout } from "../../sections/block-layout";
import { useVisibleEntries } from "./useVisibleEntries";

type Entry = {
  id: string;
  title: string;
  body?: string;
  description?: string;
  content: ReactNode;
  visibility?: PageForgeSectionNode["visibility"];
};
type Props = {
  entries: Entry[];
  label: string;
  language?: string;
  layout: SearchLayout;
  editing?: boolean;
};
type Labels = ReturnType<typeof getMessages>["studio"]["sectionLayouts"];
const grids = {
  "filtered-grid": "grid grid-cols-1 gap-sm @min-[25rem]:grid-cols-2 @min-[56rem]:grid-cols-4",
  "filtered-index": "grid grid-cols-1 gap-md",
  "search-hero": "grid grid-cols-1 gap-md @min-[42rem]:grid-cols-2",
  "search-listings": "grid grid-cols-1 gap-md @min-[36rem]:grid-cols-2 @min-[60rem]:grid-cols-3",
};

function CategoryFilter({
  categories,
  selected,
  labels,
  choose,
  dropdown,
}: {
  categories: string[];
  selected: string;
  labels: Labels;
  choose: (value: string) => void;
  dropdown: boolean;
}) {
  const caption = (category: string) =>
    category === labels.all ? `${labels.category} · ${category}` : category;
  if (!categories.length) return null;
  if (dropdown)
    return (
      <SelectField
        aria-label={labels.category}
        className="w-full min-w-0"
        emptyLabel={labels.all}
        onValueChange={choose}
        value={selected}
      >
        {categories.map((category) => (
          <SelectItem key={category} value={category}>
            <span className="block max-w-[min(20rem,70vw)] truncate">{caption(category)}</span>
          </SelectItem>
        ))}
      </SelectField>
    );
  return (
    <fieldset className="flex min-w-0 flex-wrap gap-xs">
      <legend className="sr-only">{labels.category}</legend>
      {["", ...categories].map((category) => (
        <Chip
          className="h-auto min-h-9 min-w-0 px-sm py-xs whitespace-normal [&_button]:text-start"
          key={category}
          label={category ? caption(category) : labels.all}
          onClick={() => choose(category)}
          selected={category === selected}
        />
      ))}
    </fieldset>
  );
}

export function SearchCollection({ entries, label, language, layout, editing }: Props) {
  const locale = language?.split("-")[0] === "tr" ? "tr" : "en";
  const labels = getMessages(locale).studio.sectionLayouts;
  const items = useVisibleEntries(entries);
  const input = useRef<HTMLInputElement>(null);
  const [query, setQuery] = useState("");
  const [category, choose] = useState("");
  const [submitted, setSubmitted] = useState(false);
  if (!items.length) return <p role="status">{labels.noResults}</p>;

  const categories = [
    ...new Set(items.map((item) => item.description?.trim() ?? "").filter(Boolean)),
  ];
  const selected = categories.includes(category) ? category : "";
  const terms = query.trim().toLocaleLowerCase(locale).split(/\s+/).filter(Boolean);
  const results = items.filter((item) => {
    if (selected && item.description?.trim() !== selected) return false;
    const copy = [item.title, item.description, item.body].join(" ").toLocaleLowerCase(locale);
    return terms.every((term) => copy.includes(term));
  });
  const hero = layout === "search-hero";
  const properties = hero || layout === "search-listings";
  const expanded = !hero || editing || submitted;
  const reset = () => {
    setQuery("");
    choose("");
    setSubmitted(false);
    input.current?.focus();
  };
  return (
    <div className="grid min-w-0 gap-md" data-renderer={layout}>
      <div
        className={
          properties
            ? "flex min-w-0 flex-wrap items-center gap-sm rounded-xl bg-muted p-md"
            : "grid min-w-0 gap-sm"
        }
      >
        <div className={properties ? "min-w-0 flex-[2_1_15rem]" : "max-w-md"}>
          <SearchBar
            aria-label={`${labels.search} · ${label}`}
            className="border-0 bg-transparent p-0 shadow-none"
            layout="compact"
            maxLength={200}
            onChange={(event) => setQuery(event.target.value)}
            onKeyDown={(event) => {
              if (event.key === "Enter" && !event.nativeEvent.isComposing) {
                event.preventDefault();
                setSubmitted(true);
              }
            }}
            placeholder={labels.search}
            ref={input}
            value={query}
          />
        </div>
        {categories.length > 0 && (
          <div className={properties ? "min-w-0 flex-[1_1_10rem]" : "min-w-0"}>
            <CategoryFilter
              categories={categories}
              choose={choose}
              dropdown={properties}
              labels={labels}
              selected={selected}
            />
          </div>
        )}
        {hero && !expanded && (
          <Button
            onClick={() => {
              setSubmitted(true);
              input.current?.focus();
            }}
            type="button"
            variant="primary"
          >
            {labels.search}
          </Button>
        )}
      </div>
      <div className="flex flex-wrap items-center justify-between gap-xs">
        <p className="text-sm text-muted-foreground" role="status">
          {expanded &&
            (results.length ? `${labels.matches} · ${results.length}` : labels.noResults)}
        </p>
        {(query || selected || (hero && submitted)) && (
          <Button onClick={reset} size="sm" type="button" variant="outline">
            {labels.reset}
          </Button>
        )}
      </div>
      {expanded && results.length > 0 && (
        <ul aria-label={label} className={grids[layout]}>
          {results.map((item) => (
            <li className="min-w-0" key={item.id}>
              {item.content}
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}
