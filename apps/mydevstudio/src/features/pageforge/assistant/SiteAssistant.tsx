import { getMessages, type Locale } from "@internal/config/i18n";
import { Button } from "@mydevstudio/ui/button";

import {
  newPagePath,
  pageForgeSectionAssistantPath,
  pagePath,
  siteAssistantPath,
  sitePath,
} from "@/features/pageforge/routes";

type Item = { id: string; title: string };

export function SiteAssistant({
  enabled,
  locale,
  site,
  pages,
  pageId,
  sections,
}: {
  enabled: boolean;
  locale: Locale;
  site: Item;
  pages: Item[];
  pageId?: string;
  sections: Item[] | null;
}) {
  const labels = getMessages(locale).studio.sites;
  const current = pages.find((page) => page.id === pageId);
  return (
    <main
      className="mx-auto grid w-full max-w-5xl gap-lg px-md py-xl"
      id="admin-content"
      tabIndex={-1}
    >
      <header className="grid gap-sm">
        <Button className="w-fit" href={sitePath(site.id)} variant="link">
          {labels.back}
        </Button>
        <h1 className="text-3xl font-semibold tracking-tight wrap-anywhere">
          {labels.assistant} · {site.title}
        </h1>
        {!enabled && <p role="status">{labels.unavailable}</p>}
      </header>
      {pages.length === 0 ? (
        <div className="grid gap-sm">
          <p>{labels.noPages}</p>
          <Button className="w-fit" href={newPagePath(site.id)}>
            {getMessages(locale).studio.create.create}
          </Button>
        </div>
      ) : (
        <div className="grid items-start gap-lg md:grid-cols-[minmax(0,1fr)_minmax(0,2fr)]">
          <nav
            aria-label={labels.choosePage}
            className="grid gap-sm rounded-xl border border-border bg-card p-lg"
          >
            <h2 className="font-semibold">{labels.choosePage}</h2>
            {pages.map((page) => (
              <Button
                aria-current={page.id === pageId ? "page" : undefined}
                href={siteAssistantPath(site.id, page.id)}
                key={page.id}
                variant={page.id === pageId ? "primary" : "outline"}
              >
                {page.title}
              </Button>
            ))}
          </nav>
          {current && (
            <section className="grid min-w-0 gap-md rounded-xl border border-border bg-card p-lg">
              <h2 className="text-xl font-semibold wrap-anywhere">{current.title}</h2>
              {sections && (
                <div className="grid gap-sm">
                  <p>{sections.length ? labels.chooseSection : labels.noSections}</p>
                  {sections.map((section, index) => (
                    <Button
                      href={pageForgeSectionAssistantPath(site.id, current.id, section.id)}
                      key={section.id}
                      variant="outline"
                    >
                      {index + 1} · {section.title}
                    </Button>
                  ))}
                </div>
              )}
              {enabled && !sections && <p>{labels.inEditor}</p>}
              <Button
                className="w-fit"
                href={pagePath(site.id, current.id)}
                variant={sections?.length ? "link" : "primary"}
              >
                {labels.edit}
              </Button>
            </section>
          )}
        </div>
      )}
    </main>
  );
}
