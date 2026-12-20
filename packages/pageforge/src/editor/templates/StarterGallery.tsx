"use client";
import styles from "./starter-gallery.module.css";

import { type ReactNode, useState } from "react";

import { Button } from "@mydevstudio/ui/button";
import { CatalogItemCard } from "@mydevstudio/ui/catalog-card";
import {
  ArrowLeft,
  Check,
  FilePlus2,
  Import,
  LayoutGrid,
  Lock,
  Sparkles,
} from "@mydevstudio/ui/icons";
import { SearchBar } from "@mydevstudio/ui/search-bar";
import { WizardStepper } from "@mydevstudio/ui/wizard-stepper";

import {
  type PageForgeStarter,
  pageForgeStarterCategories,
  pageForgeStarters,
} from "../../templates/templates";

const art: Record<string, string> = {
  agency: "projects/art-pf-dashboard",
  "app-launch": "projects/art-pf-app1",
  "coming-soon": "landscapes/evening-study",
  conference: "editorial/gallery-city",
  course: "editorial/article-window",
  "editorial-portfolio": "projects/art-pf-identity",
  emlakci: "programs/home-house",
  "fan-page": "editorial/gallery-forest",
  "links-business": "programs/field-window",
  "links-creator": "editorial/article-portrait",
  "links-music": "editorial/gallery-moon",
  "local-service": "programs/grove-vase",
  "personal-resume": "projects/art-pf-identity1",
  "photo-gallery": "landscapes/art-photo-peaks",
  photographer: "editorial/gallery-portrait",
  portfolio: "projects/art-pf-app",
  "product-launch": "catalog/lamp",
  "restaurant-menu": "editorial/olive-ember",
  "saas-landing": "projects/art-pf-dashboard1",
  "saas-minimal": "projects/art-pf-dashboard3",
  "service-event": "editorial/posts-table",
  showroom: "catalog/tray",
  "studio-starter": "projects/art-mellow-signal",
  trainer: "landscapes/art-trainer-run",
};

function title(s: PageForgeStarter) {
  const doc = s.pages[0]?.sections[0]?.document;
  return (doc && "heading" in doc && doc.heading) || s.label;
}

function SetupSteps({ href, configuring = false }: { href?: string; configuring?: boolean }) {
  return (
    <div className="mx-auto mb-xl flex max-w-xl flex-wrap items-center justify-center gap-md">
      <WizardStepper
        className="min-w-0 flex-1 basis-64 gap-xs border-0 bg-transparent p-0 shadow-none"
        current={configuring ? 2 : 1}
        label="Site setup"
        steps={[{ href, title: "Choose a start" }, { title: "Make it yours" }]}
      />
      <span className="inline-flex items-center gap-xs text-sm text-muted-foreground">
        <Lock size={14} /> Private draft
      </span>
    </div>
  );
}

function pageCount({ pages }: PageForgeStarter) {
  return `${pages.length} ${pages.length === 1 ? "page" : "pages"}`;
}

function Sample({ starter, large = false }: { starter: PageForgeStarter; large?: boolean }) {
  const sheet = (
    <>
      <span>{title(starter)}</span>
      <div
        style={{
          backgroundImage: `url("/artwork/${art[starter.id] ?? "editorial/gallery-coast"}.svg")`,
        }}
      />
    </>
  );
  return (
    <div aria-hidden="true" data-sample="">
      <div data-browser="">
        <small>●　●　●　　 {starter.id}</small>
        {sheet}
      </div>
      {large && <div data-mobile="">{sheet}</div>}
    </div>
  );
}
function Choices({
  base,
  starters,
  featured = false,
}: {
  base: string;
  starters: readonly PageForgeStarter[];
  featured?: boolean;
}) {
  return (
    <div data-choices={featured ? "featured" : "grid"}>
      {starters.map((starter) => {
        const href = `${base}?starter=${starter.id}`;
        const doc = starter.pages[0]?.sections[0]?.document;
        return (
          <CatalogItemCard
            className="gap-md p-md text-left [&>div:last-child]:mt-auto"
            key={starter.id}
            kind="template"
            kindLabel={`${starter.category ?? "Basics"} · ${pageCount(starter)}`}
            preview={
              <>
                <Sample large={featured} starter={starter} />
                {featured && (
                  <ul className="mt-md flex flex-wrap gap-sm">
                    {starter.pages.map((page) => (
                      <li className="flex items-center gap-xs text-sm" key={page.key}>
                        <Check className="text-primary" size={16} />
                        {page.document.title}
                      </li>
                    ))}
                  </ul>
                )}
              </>
            }
            primaryAction={{
              href: `${href}#apply-template`,
              label: featured ? "Use this design" : "Use",
            }}
            secondaryAction={{ href: `${href}&preview=1`, label: "Preview" }}
            summary={featured ? (doc && "body" in doc && doc.body) || starter.label : undefined}
            title={featured ? title(starter) : starter.label}
          />
        );
      })}
    </div>
  );
}

const ordered = [...pageForgeStarters].sort(
  (a, b) => Number(b.id === "restaurant-menu") - Number(a.id === "restaurant-menu"),
);
export function StarterGallery({
  sitesPath,
  selected,
  children,
}: {
  sitesPath: string;
  selected?: string;
  children?: ReactNode;
}) {
  const base = `${sitesPath}/templates`;
  const [search, setSearch] = useState("");
  const [category, setCategory] = useState("All");
  const current = ordered.find((s) => s.id === selected);
  const [first, ...rest] = ordered.filter(
    (s) =>
      (category === "All" || category === (s.category ?? "Basics")) &&
      [title(s), s.label, s.category, s.id]
        .join(" ")
        .toLowerCase()
        .includes(search.trim().toLowerCase()),
  );
  return (
    <main className={styles.gallery} id="admin-content" tabIndex={-1}>
      <div data-shell="" id={current ? "apply-template" : undefined}>
        <SetupSteps configuring={!!current} href={base} />
        {current ? (
          <>
            <h1>Make it yours</h1>
            <p>
              {current.pages.length === 1
                ? "This template creates one site with one page."
                : "Choose the pages for your site and which one visitors see first."}
            </p>
            <div data-setup="">
              <div>
                <Sample large starter={current} />
                <h2>{title(current)}</h2>
                <p>
                  {current.label} · {pageCount(current)}
                </p>
                <div data-actions="">
                  <Button href={`${base}?starter=${current.id}&preview=1`} variant="outline">
                    Open live preview
                  </Button>
                  <Button href={base} variant="ghost">
                    Change template
                  </Button>
                </div>
              </div>
              {children}
            </div>
          </>
        ) : (
          <>
            <h1>Find your starting point</h1>
            <p>Every design opens as real pages you can edit.</p>
            <SearchBar
              aria-label="Search templates"
              categories={["All", ...pageForgeStarterCategories, "Basics"]}
              className="mb-lg items-center border-0 bg-transparent p-0 shadow-none [&_fieldset]:justify-center"
              layout="compact"
              onCategoryChange={setCategory}
              onChange={(event) => setSearch(event.target.value)}
              onClear={() => setSearch("")}
              placeholder="Search restaurant, portfolio, studio…"
              selectedCategory={category}
              showResultStatus={false}
              value={search}
            />
            {first ? (
              <>
                <Choices base={base} featured starters={[first]} />
                <Choices base={base} starters={rest} />
              </>
            ) : (
              <div role="status">
                No designs match.{" "}
                <Button
                  onClick={() => {
                    setCategory("All");
                    setSearch("");
                  }}
                  variant="outline"
                >
                  Clear filters
                </Button>
              </div>
            )}
          </>
        )}
        <Button href={sitesPath} variant="link">
          <ArrowLeft />
          All sites
        </Button>
      </div>
    </main>
  );
}

const picks = [
  "restaurant-menu",
  "portfolio",
  "saas-minimal",
  "photo-gallery",
  "showroom",
  "trainer",
];
const designs = picks.flatMap((id) => ordered.filter((item) => item.id === id));

export function StartSite({
  children,
  hasSites,
  sitesPath,
}: {
  children: ReactNode;
  hasSites: boolean;
  sitesPath: string;
}) {
  const base = `${sitesPath}/templates`;
  return (
    <main className={styles.gallery} data-start="" id="admin-content" tabIndex={-1}>
      <div data-shell="">
        <header id="create-site">
          <div aria-hidden="true" data-art="">
            {designs.slice(0, 4).map((s) => (
              <Sample key={s.id} starter={s} />
            ))}
          </div>
          <SetupSteps />
          <h1>Site Builder</h1>
          <p>
            Start with a design or build one page at a time.
            <br />
            Your site stays private until you publish.
          </p>
          <div data-links="">
            <Button href={base}>
              <LayoutGrid />
              Browse site templates
            </Button>
            <Button href={`${sitesPath}/new`} variant="outline">
              <FilePlus2 />
              Create a site from a page
            </Button>
          </div>
          <div data-links="">
            <Button href={`${sitesPath}/assistant`} size="sm" variant="ghost">
              <Sparkles />
              Generate a site draft
            </Button>
            <Button href={`${sitesPath}/import`} size="sm" variant="ghost">
              <Import />
              Import a site
            </Button>
            {hasSites && (
              <Button href="#my-sites" size="sm" variant="link">
                Your sites
              </Button>
            )}
          </div>
        </header>
        {children}
        <div data-heading="">
          <h2>Start from a design</h2>
          <Button href={base} variant="link">
            All templates →
          </Button>
        </div>
        <Choices base={base} starters={designs} />
      </div>
    </main>
  );
}
