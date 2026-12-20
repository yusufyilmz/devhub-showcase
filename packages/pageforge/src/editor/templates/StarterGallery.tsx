"use client";
import styles from "./starter-gallery.module.css";

import { type ReactNode, useState } from "react";

import { Button } from "@mydevstudio/ui/button";
import {
  ArrowLeft,
  Check,
  FilePlus2,
  Import,
  LayoutGrid,
  Lock,
  Search,
  Sparkles,
} from "@mydevstudio/ui/icons";
import { Input } from "@mydevstudio/ui/input";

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
function Choice({
  starter,
  featured = false,
  base,
}: {
  base: string;
  starter: PageForgeStarter;
  featured?: boolean;
}) {
  const href = `${base}?starter=${starter.id}`;
  const doc = starter.pages[0]?.sections[0]?.document;
  return (
    <article data-featured={featured}>
      <Sample large={featured} starter={starter} />
      <div data-info="">
        <small>
          {starter.category ?? "Basics"} · {starter.pages.length}{" "}
          {starter.pages.length === 1 ? "page" : "pages"}
        </small>
        <h2>{featured ? title(starter) : starter.label}</h2>
        {featured && (
          <>
            <p>{(doc && "body" in doc && doc.body) || starter.label}</p>
            <ul>
              {starter.pages.map((page) => (
                <li key={page.key}>
                  <Check size={16} />
                  {page.document.title}
                </li>
              ))}
            </ul>
          </>
        )}
        <div data-actions="">
          <Button
            href={`${href}#apply-template`}
            size="sm"
            variant={featured ? "default" : "outline"}
          >
            {featured ? "Use this design" : "Use"}
          </Button>
          <Button href={`${href}&preview=1`} size="sm" variant={featured ? "outline" : "ghost"}>
            Preview
          </Button>
        </div>
      </div>
    </article>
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
        <nav aria-label="Site setup">
          <a aria-current={!current ? "step" : undefined} href={base}>
            1　Choose a start
          </a>
          <span aria-current={current ? "step" : undefined}>2　Make it yours</span>
          <span>
            <Lock size={14} /> Private draft
          </span>
        </nav>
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
                  {current.label} · {current.pages.length}{" "}
                  {current.pages.length === 1 ? "page" : "pages"}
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
            <div data-search="">
              <Input
                aria-label="Search templates"
                icon={<Search />}
                onChange={(e) => setSearch(e.target.value)}
                placeholder="Search restaurant, portfolio, studio…"
                type="search"
                value={search}
              />
            </div>
            <div data-filters="">
              {["All", ...pageForgeStarterCategories, "Basics"].map((name) => (
                <Button
                  aria-pressed={category === name}
                  key={name}
                  onClick={() => setCategory(name)}
                  size="sm"
                  variant={category === name ? "default" : "outline"}
                >
                  {name}
                </Button>
              ))}
            </div>
            {first ? (
              <>
                <Choice base={base} featured starter={first} />
                <div data-choices="">
                  {rest.map((s) => (
                    <Choice base={base} key={s.id} starter={s} />
                  ))}
                </div>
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
          <nav aria-label="Site setup">
            <span aria-current="step">1　Choose a start</span>
            <span>2　Make it yours</span>
            <span>
              <Lock size={14} /> Private draft
            </span>
          </nav>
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
        <div data-choices="">
          {designs.map((starter) => (
            <Choice base={base} key={starter.id} starter={starter} />
          ))}
        </div>
      </div>
    </main>
  );
}
