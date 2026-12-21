import { format, getMessages, type Locale } from "@internal/config/i18n";
import { Button } from "@mydevstudio/ui/button";

import { newPagePath, sitePath, sitesPath } from "@/features/pageforge/routes";

type Site = { published?: boolean; id: string; handle: string | null; settings: { title: string } };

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
          {builderEnabled && <Button href={`${sitesPath}#create-site`}>{labels.createSite}</Button>}
          {builderEnabled && (
            <Button href={sitesPath} variant="outline">
              {labels.allSites}
            </Button>
          )}
          <Button href="/studio/account" variant="outline">
            {labels.account}
          </Button>
          <Button href="/studio/billing" variant="outline">
            {labels.billing}
          </Button>
          {portfolioHref && (
            <Button href={portfolioHref} variant="outline">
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
              {sites.map(({ id, handle, settings, published }) => (
                <li className="grid gap-sm rounded-xl border border-border bg-card p-lg" key={id}>
                  <h3 className="text-lg font-semibold">{settings.title}</h3>
                  <p className="text-muted-foreground">
                    {published ? getMessages(locale).studio.sites.published : labels.privateDraft}
                    {handle && ` · /${handle}`}
                  </p>
                  <div className="flex flex-wrap gap-xs">
                    <Button
                      aria-label={`${labels.openSite} · ${settings.title}`}
                      href={sitePath(id)}
                    >
                      {labels.openSite}
                    </Button>
                    <Button
                      aria-label={format(labels.createPageIn, { title: settings.title })}
                      href={newPagePath(id)}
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
