import { format, getMessages, type Locale } from "@shared/i18n";
import { Button } from "@shared/ui/button";

import { newPagePath, newSitePath, sitePath, sitesPath } from "@/services/pageforge/builder-paths";

type Site = { id: string; handle: string | null; settings: { title: string } };

export function StudioHome({
  builderEnabled,
  locale = "en",
  portfolioHref,
  sites,
}: {
  builderEnabled: boolean;
  locale?: Locale;
  portfolioHref?: string;
  sites: Site[];
}) {
  const labels = getMessages(locale).studio.home;
  return (
    <main
      className="mx-auto grid w-full max-w-5xl gap-lg px-md py-xl"
      id="admin-content"
      tabIndex={-1}
    >
      <header className="grid gap-sm">
        <h1 className="text-3xl font-semibold tracking-tight">{labels.title}</h1>
        <nav aria-label={labels.title} className="flex flex-wrap gap-sm">
          {builderEnabled && (
            <Button href={newSitePath} presentation="expressive">
              {labels.createSite}
            </Button>
          )}
          {builderEnabled && (
            <Button href={sitesPath} presentation="expressive" variant="outline">
              {labels.allSites}
            </Button>
          )}
          <Button href="/studio/account" presentation="expressive" variant="outline">
            {labels.account}
          </Button>
          <Button href="/studio/billing" presentation="expressive" variant="outline">
            {labels.billing}
          </Button>
          {portfolioHref && (
            <Button href={portfolioHref} presentation="expressive" variant="outline">
              {labels.portfolio}
            </Button>
          )}
        </nav>
      </header>
      {builderEnabled && (
        <section aria-labelledby="studio-sites" className="grid gap-sm">
          <h2 className="text-xl font-semibold" id="studio-sites">
            {labels.sites}
          </h2>
          {sites.length === 0 ? (
            <p className="text-muted-foreground">{labels.empty}</p>
          ) : (
            <ul className="grid gap-sm sm:grid-cols-2">
              {sites.map(({ id, handle, settings }) => (
                <li className="grid gap-sm rounded-xl border border-border bg-card p-lg" key={id}>
                  <h3 className="text-lg font-semibold">{settings.title}</h3>
                  <p className="text-muted-foreground">
                    {handle ? `/${handle}` : labels.privateDraft}
                  </p>
                  <div className="flex flex-wrap gap-xs">
                    <Button
                      aria-label={format(labels.openSiteNamed, { title: settings.title })}
                      href={sitePath(id)}
                      presentation="expressive"
                    >
                      {labels.openSite}
                    </Button>
                    <Button
                      aria-label={format(labels.createPageIn, { title: settings.title })}
                      href={newPagePath(id)}
                      presentation="expressive"
                      variant="outline"
                    >
                      {labels.createPage}
                    </Button>
                  </div>
                </li>
              ))}
            </ul>
          )}
        </section>
      )}
    </main>
  );
}
