"use client";

import "./section-catalog.css";

import { type ReactNode, useEffect, useId, useRef, useState } from "react";

import { Button } from "../../actions/button";
import { Card } from "../../cards/card";
import { CatalogItemCard } from "../../cards/catalog-card";
import { Badge } from "../../feedback/badge";
import { Label } from "../../forms/label";
import { SearchBar } from "../../navigation/search-bar";

const groups = ["All", "Story", "Work", "Media", "Connect"] as const;

export type SectionCatalogProps<Id extends string> = {
  sections: readonly { id: Id; category: string; name: string; description: string }[];
  renderPreview: (id: Id) => ReactNode;
  renderThumbnail: (id: Id) => ReactNode;
};
export function SectionCatalog<Id extends string>({
  sections,
  renderPreview,
  renderThumbnail,
}: SectionCatalogProps<Id>) {
  const [query, setQuery] = useState("");
  const [group, setGroup] = useState("All");
  const [expanded, setExpanded] = useState(false);
  const [selected, setSelected] = useState<Id>();
  const preview = useRef<HTMLDivElement>(null);
  const trigger = useRef<HTMLButtonElement>(null);
  const id = useId();
  const search = query.trim().toLocaleLowerCase();
  const matches = sections.filter(
    ({ category, description, name }) =>
      (group === "All" || category === group) &&
      `${name} ${description}`.toLocaleLowerCase().includes(search),
  );

  useEffect(() => {
    if (selected) preview.current?.focus();
  }, [selected]);

  return (
    <Card asChild interaction="static" layout="plain">
      <section
        aria-labelledby={`${id}-title`}
        className="home-library-catalog section-catalog min-w-0"
      >
        <div className="section-catalog-heading">
          <div>
            <h3 id={`${id}-title`}>Browse all {sections.length} section examples</h3>
            <p>Pick a card to see how the section looks in a portfolio.</p>
          </div>
          <Badge variant="secondary">{sections.length} examples</Badge>
        </div>
        <div className="my-lg grid gap-xs">
          <Label htmlFor={`${id}-search`}>Find a section</Label>
          <SearchBar
            aria-label="Find a section"
            categories={groups}
            className="border-0 p-0 shadow-none"
            id={`${id}-search`}
            onCategoryChange={(category) => {
              setGroup(category);
              setSelected(undefined);
            }}
            onChange={(event) => {
              setQuery(event.target.value);
              setSelected(undefined);
            }}
            onClear={() => {
              setQuery("");
              setSelected(undefined);
            }}
            placeholder="Try gallery, skills or contact"
            resultCount={matches.length}
            selectedCategory={group}
            value={query}
          />
        </div>
        {selected && (
          <div
            className="my-md grid min-w-0 scroll-mt-24 gap-s rounded-xl focus-visible:outline-2 focus-visible:outline-ring"
            id={`${id}-preview`}
            key={selected}
            ref={preview}
            tabIndex={-1}
          >
            <Button
              className="justify-self-end"
              onClick={() => {
                setSelected(undefined);
                trigger.current?.focus();
              }}
              size="sm"
              type="button"
              variant="ghost"
            >
              Close preview
            </Button>
            {renderPreview(selected)}
          </div>
        )}
        <ul
          aria-label="Available section types"
          className="section-catalog-grid"
          data-expanded={expanded || Boolean(search) || group !== "All"}
          id={`${id}-results`}
        >
          {matches.map(({ category, description, id: exampleId, name }) => (
            <li className="relative min-w-0" key={exampleId}>
              <CatalogItemCard
                className="h-full gap-sm p-sm"
                kind="content"
                kindLabel={category}
                preview={renderThumbnail(exampleId)}
                state={selected === exampleId ? "selected" : "default"}
                summary={description}
                title={name}
              />
              <Button
                aria-controls={selected === exampleId ? `${id}-preview` : undefined}
                aria-label={name}
                aria-pressed={selected === exampleId}
                className="absolute inset-0 cursor-pointer rounded-lg hover:ring hover:ring-ring focus-visible:outline-2 focus-visible:outline-ring"
                onClick={(event) => {
                  trigger.current = event.currentTarget;
                  setSelected(exampleId);
                  if (selected === exampleId) preview.current?.focus();
                }}
                type="button"
                unstyled
              />
            </li>
          ))}
        </ul>
        {!search && group === "All" && (
          <Button
            aria-controls={`${id}-results`}
            aria-expanded={expanded}
            className="section-catalog-reveal"
            onClick={() => {
              setExpanded(!expanded);
              setSelected(undefined);
            }}
            type="button"
            variant="ghost"
          >
            {expanded ? "Show fewer sections" : "Show all section types"}{" "}
            <span aria-hidden="true">{expanded ? "↑" : "↓"}</span>
          </Button>
        )}
        {matches.length === 0 && (
          <div className="section-catalog-empty">
            <p>No sections match your search.</p>
            <Button
              onClick={() => {
                setQuery("");
                setGroup("All");
              }}
              type="button"
              variant="outline"
            >
              Clear filters
            </Button>
          </div>
        )}
      </section>
    </Card>
  );
}
