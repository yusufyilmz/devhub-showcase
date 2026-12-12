import { format, getMessages, type Locale } from "@shared/i18n";
import { StudioButton } from "@shared/ui_old/studio-button";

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
          {builderEnabled && <StudioButton href={newSitePath}>{labels.createSite}</StudioButton>}
          {builderEnabled && (
            <StudioButton href={sitesPath} variant="outline">
              {labels.allSites}
            </StudioButton>
          )}
          <StudioButton href="/studio/account" variant="outline">
            {labels.account}
          </StudioButton>
          <StudioButton href="/studio/billing" variant="outline">
            {labels.billing}
          </StudioButton>
          {portfolioHref && (
            <StudioButton href={portfolioHref} variant="outline">
              {labels.portfolio}
            </StudioButton>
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
                    <StudioButton
                      aria-label={format(labels.openSiteNamed, { title: settings.title })}
                      href={sitePath(id)}
                    >
                      {labels.openSite}
                    </StudioButton>
                    <StudioButton
                      aria-label={format(labels.createPageIn, { title: settings.title })}
                      href={newPagePath(id)}
                      variant="outline"
                    >
                      {labels.createPage}
                    </StudioButton>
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
