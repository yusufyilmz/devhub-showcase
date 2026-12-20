import styles from "./site-builder.module.css";

import type { ComponentProps, ReactNode } from "react";

import { Button } from "@mydevstudio/ui/button";
import { ArrowLeft, ArrowRight, Eye, FileText, Globe, House, Plus } from "@mydevstudio/ui/icons";

import { PageOptionsButton, SitePreview, SiteTools } from "./SiteTools";
import { sitePanel } from "./styles";

type Page = {
  id: string;
  title: string;
  slug: string;
  options: ReactNode;
  previewUrl: string;
  releaseLabel?: string;
  href: string;
};
export type SiteBuilderProps = Omit<ComponentProps<typeof SiteTools>, "children" | "pages"> & {
  pages: Page[];
  title: string;
  handle: string | null;
  homePageId?: string | null;
  error?: ReactNode;
  links: { sites: string; create: string; release: string };
};
export function SiteBuilder({
  pages,
  title,
  handle,
  homePageId,
  error,
  links,
  ...tools
}: SiteBuilderProps) {
  return (
    <main className={styles.site} id="admin-content" tabIndex={-1}>
      <SiteTools {...tools} pages={pages}>
        <div data-shell="">
          <header>
            <div>
              <Button href={links.sites} variant="link">
                <ArrowLeft />
                Site Builder
              </Button>
              <h1>{title}</h1>
              <p>
                <Globe size={16} /> {handle ? `/${handle}` : "Private draft"}
              </p>
            </div>
            <div data-actions="">
              <Button href={links.create}>
                <Plus />
                Create page
              </Button>
              <Button href={links.release} variant="outline">
                Review publication
              </Button>
            </div>
          </header>
          {error}
          <section className={sitePanel} id="pages">
            <div>
              <h2 className="text-xl font-semibold">
                Pages <small>{pages.length}</small>
              </h2>
              {pages.length > 0 && <p>Open a page to edit its sections in Page Builder.</p>}
            </div>
            {pages.length ? (
              <ul className="grid gap-md" data-page-grid="">
                {pages.map((page) => (
                  <PageCard home={homePageId === page.id} key={page.id} page={page} />
                ))}
              </ul>
            ) : (
              <p className="text-muted-foreground">
                Add the first page to this site, or start with a page template.
              </p>
            )}
          </section>
        </div>
      </SiteTools>
    </main>
  );
}

function PageCard({ page, home }: { page: Page; home: boolean }) {
  const preview = page.previewUrl;
  return (
    <li data-home={home} data-page="">
      <div aria-hidden="true" data-thumbnail="" inert>
        <SitePreview src={preview} title={page.title} />
      </div>
      <div className="flex flex-wrap items-center justify-between gap-sm">
        <div data-title="">
          {home ? <House /> : <FileText />}
          <div>
            <h3 className="font-semibold">
              <a className="hover:underline" href={page.href}>
                {page.title}
              </a>
              {home && <small>Homepage</small>}
            </h3>
            <p className="text-sm text-muted-foreground">/{home ? "" : page.slug}</p>
            {page.releaseLabel && <p className="text-sm font-medium">{page.releaseLabel}</p>}
          </div>
        </div>
        <div className="flex flex-wrap gap-xs" data-page-actions="">
          <PageOptionsButton id={page.id} title={page.title} />
          <Button
            aria-label={`Preview ${page.title}`}
            className="w-10 px-0"
            href={preview}
            title="Preview page"
            variant="ghost"
          >
            <Eye />
          </Button>
          <Button
            aria-label={`Edit ${page.title}`}
            href={page.href}
            variant={home ? "default" : "outline"}
          >
            Edit
            <ArrowRight />
          </Button>
        </div>
      </div>
    </li>
  );
}
