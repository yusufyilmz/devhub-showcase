import styles from "./catalog.module.css";
import shared from "./playground.module.css";

import { useId, useRef, useState } from "react";

import { applySectionCommands } from "@internal/pageforge/sections";
import { Button } from "@mystudio/ui/button";
import { CatalogPicker } from "@mystudio/ui/catalog-picker";
import { Dialog, DialogClose, DialogContent, DialogTrigger } from "@mystudio/ui/dialog";
import { Search } from "@mystudio/ui/icons";
import type { AppearanceValues } from "@mystudio/ui/theme/appearance";
import { ThemeScopeProvider } from "@mystudio/ui/theme/providers";

import { previewTheme } from "./appearance";
import { ComponentLayout } from "./ComponentCustomizer";
import type { Insert } from "./inserts";
import { PageContent } from "./PageCanvas";
import { type Item, library, makeItem } from "./page-model";
import { SectionPreview } from "./SectionPreview";

type Entry = Insert | Item;
type CatalogProps<T extends Entry> = {
  entries: readonly T[];
  initial: T;
  theme?: AppearanceValues;
  destination?: string;
  action?: (item: T) => { label: string; apply?: () => void; reason?: string };
};

// Keep the samples stable while browsing. Insertion gives the chosen draft fresh IDs.
export const pageExamples = library.map((kind) => makeItem(kind));
const services = pageExamples.find((item) => item.kind === "Services") ?? makeItem("Services");

function title(item: Entry) {
  return "label" in item ? item.label : item.kind;
}

function category(item: Entry) {
  return "label" in item ? item.kind : "Sections";
}

function detail(item: Entry) {
  return item.section.document.header?.title || category(item);
}

function Example({ item }: { item: Entry }) {
  if ("label" in item)
    return (
      <div className={shared.sample}>
        <SectionPreview section={item.section} />
      </div>
    );
  if (item.kind === "Hero")
    return (
      <div className={styles.hero}>
        <PageContent item={item} />
      </div>
    );
  return <PageContent item={item} />;
}

function Catalog<T extends Entry>({
  entries,
  initial,
  action,
  destination,
  theme,
}: CatalogProps<T>) {
  const [query, setQuery] = useState("");
  const [current, select] = useState(initial);
  const panel = useRef<HTMLElement>(null);
  const id = useId();
  const search = query.trim().toLocaleLowerCase();
  const ordered = [initial, ...entries.filter((entry) => entry !== initial)];
  const results = ordered.filter((entry) =>
    [title(entry), category(entry), detail(entry)].join(" ").toLocaleLowerCase().includes(search),
  );
  const layoutNode = current.section.document.content.find(
    (node) => node.kind === "gallery" || node.kind === "faq" || node.kind === "group",
  );
  const confirm = action?.(current);
  const name = title(current);
  const visible = results.some((item) => item.section.id === current.section.id);
  const picker = (
    <CatalogPicker
      className={styles.catalog}
      emptyMessage="No matches. Try another name."
      filterLabel={action ? "Search library" : "Find a section"}
      onQueryChange={setQuery}
      preview={
        <ThemeScopeProvider
          {...previewTheme(theme)}
          aria-label={`${name} example`}
          className={styles.preview}
          key={current.section.id}
          role="group"
          tabIndex={0}
        >
          <Example item={current} />
        </ThemeScopeProvider>
      }
      previewHeader={
        <div className={styles.header}>
          <div className={styles.caption}>
            <span aria-hidden="true" />
            Live preview · {name}
          </div>
          {layoutNode && category(current) !== "Layouts" && (
            <ComponentLayout
              edit={(command) => {
                const section = applySectionCommands(
                  current.section,
                  Array.isArray(command) ? command : [command],
                );
                select({ ...current, section });
              }}
              node={layoutNode}
            />
          )}
        </div>
      }
      previewProps={{ "aria-label": `${name} preview`, id, ref: panel }}
      query={query}
      resultsLabel="Section examples"
      state={results.length ? "results" : "empty"}
    >
      {results.map((entry) => {
        const label = title(entry);
        const duplicate = entries.some((other) => other !== entry && title(other) === label);
        const type = category(entry).slice(0, -1).toLowerCase();
        return (
          <div className={styles.entry} key={entry.section.id}>
            <Button
              aria-controls={id}
              aria-describedby={`${id}-${entry.section.id}`}
              aria-pressed={entry.section.id === current.section.id}
              className={styles.choice}
              onClick={(event) => {
                if (entry.section.id !== current.section.id) select(entry);
                if (
                  event.detail > 0 &&
                  panel.current &&
                  panel.current.getBoundingClientRect().top >
                    event.currentTarget.getBoundingClientRect().bottom
                ) {
                  panel.current.scrollIntoView({ block: "nearest" });
                }
              }}
              type="button"
              unstyled
            >
              <strong>{duplicate ? `${label} ${type}` : label}</strong>
              <span aria-hidden="true" id={`${id}-${entry.section.id}`}>
                {detail(entry)}
              </span>
            </Button>
            <div aria-hidden="true" className={styles.thumbnail} inert>
              <ThemeScopeProvider {...previewTheme(theme)}>
                <Example item={entry} />
              </ThemeScopeProvider>
            </div>
          </div>
        );
      })}
    </CatalogPicker>
  );
  if (!confirm) return picker;
  return (
    <DialogContent
      actions={
        <div className={styles.actions}>
          <p>{visible ? confirm.reason : "Select a result or clear the filter to continue."}</p>
          <DialogClose asChild>
            <Button disabled={!visible || !confirm.apply} onClick={confirm.apply} type="button">
              {confirm.label}
            </Button>
          </DialogClose>
        </div>
      }
      bodyClassName={styles.body}
      className={styles.dialog}
      description={destination}
      size="lg"
      title="Add content"
    >
      {picker}
    </DialogContent>
  );
}

export function BrowseCatalog<T extends Entry>(
  props: CatalogProps<T> & Required<Pick<CatalogProps<T>, "action">>,
) {
  const [open, setOpen] = useState(false);
  return (
    <Dialog onOpenChange={setOpen} open={open}>
      <DialogTrigger asChild>
        <Button size="sm" variant="outline">
          <Search />
          Browse all
        </Button>
      </DialogTrigger>
      {open && <Catalog {...props} />}
    </Dialog>
  );
}

export function SectionCatalog() {
  return <Catalog entries={pageExamples} initial={services} />;
}
