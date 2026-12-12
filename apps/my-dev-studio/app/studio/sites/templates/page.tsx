import {
  type PageForgeStarter,
  pageForgeStarter,
  pageForgeStarterCategories,
  pageForgeStarters,
  pageForgeTemplateKey,
} from "@shared/lib/services/pageforge-templates";
import { pageForgePageContentSchema } from "@shared/types";
import { Button } from "@shared/ui/button";
import { PageForgePageComposition } from "@shared/ui_old/pageforge";

import { requirePageForgeBuilder } from "@/services/pageforge/builder-access";
import { sitesPath } from "@/services/pageforge/builder-paths";
import { StarterApplyForm } from "@/views/pageforge/starter-apply-form";
import { TemplateLivePreview } from "@/views/pageforge/template-live-preview";

import { applyStarter } from "../actions";

const starterGroups = [...pageForgeStarterCategories, "Basics" as const]
  .map((category) => ({
    category,
    entries: pageForgeStarters.filter((entry) => (entry.category ?? "Basics") === category),
  }))
  .filter(({ entries }) => entries.length > 0);

export default async function PageForgeTemplates({
  searchParams,
}: {
  searchParams: Promise<{ preview?: string; starter?: string }>;
}) {
  await requirePageForgeBuilder();
  const { preview, starter: selected } = await searchParams;
  const starter: PageForgeStarter =
    pageForgeStarters.find(({ id }) => id === selected) ?? pageForgeStarter;
  const { pages, label } = starter;
  const detailHref = `${sitesPath}/templates?starter=${starter.id}`;
  const previewPages = pages.map(({ document, id, key, sections }) => ({
    content: pageForgePageContentSchema.parse({ document, sections }),
    id,
    key,
  }));

  if (preview === "1" && previewPages.length > 0) {
    return <TemplateLivePreview backHref={detailHref} label={label} pages={previewPages} />;
  }

  const key = pageForgeTemplateKey(starter);
  const navigationLabels = Object.fromEntries(pages.map((page) => [page.id, page.document.title]));
  return (
    <main
      className="mx-auto grid w-full max-w-5xl gap-lg px-md py-xl"
      id="admin-content"
      tabIndex={-1}
    >
      <div>
        <Button href={sitesPath} presentation="expressive" variant="link">
          All sites
        </Button>
        <h1 className="text-3xl font-semibold">{label}</h1>
      </div>
      <nav aria-label="Site starters" className="grid gap-md">
        {starterGroups.map(({ category, entries }) => (
          <div className="grid gap-xs" key={category}>
            <h2 className="font-mono text-muted-foreground text-xs uppercase tracking-wider">
              {category}
            </h2>
            <div className="flex flex-wrap gap-xs">
              {entries.map((entry) => (
                <Button
                  aria-current={entry.id === starter.id ? "page" : undefined}
                  href={`${sitesPath}/templates?starter=${entry.id}`}
                  key={entry.id}
                  presentation="expressive"
                  variant={entry.id === starter.id ? "default" : "outline"}
                >
                  {entry.label}
                </Button>
              ))}
            </div>
          </div>
        ))}
      </nav>
      <div>
        <Button href={`${detailHref}&preview=1`} presentation="expressive" variant="outline">
          Open live preview
        </Button>
      </div>
      <div id="apply-template">
        <StarterApplyForm
          action={applyStarter.bind(null, key)}
          key={key}
          pages={pages.map(({ document, key: pageKey, optional }) => ({
            key: pageKey,
            optional,
            title: document.title,
          }))}
          requestId={crypto.randomUUID()}
        />
      </div>
      {previewPages.map((page) => (
        <section
          className="overflow-clip rounded-xl border border-border"
          id={`starter-${page.key}`}
          key={page.key}
        >
          <PageForgePageComposition
            content={page.content}
            embedded
            hrefForPage={(target) => {
              const found = pages.find(({ id: pageId }) => pageId === target);
              return found ? `#starter-${found.key}` : undefined;
            }}
            mediaPlaceholders
            navigationLabels={navigationLabels}
            pageId={page.id}
            settings={{
              homePageId: pages[0]?.id ?? null,
              navigation: pages.map(({ id: pageId }) => pageId),
              schemaVersion: 1,
              theme: "system",
              title: label,
            }}
          />
        </section>
      ))}
    </main>
  );
}
