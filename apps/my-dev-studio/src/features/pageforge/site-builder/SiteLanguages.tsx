import { format, getMessages, type Locale, localeNames } from "@internal/config/i18n";
import type { PageForgeSettings } from "@internal/types";
import { Button } from "@mydevstudio/ui/button";
import { Label } from "@mydevstudio/ui/label";
import { SelectField, SelectItem } from "@mydevstudio/ui/select";

import { pagePath, releasePath, sitePath } from "@/features/pageforge/routes";

export function SiteLanguages({
  action,
  error,
  locale = "en",
  pages,
  saved,
  settings,
  siteId,
}: {
  action: (form: FormData) => Promise<void>;
  error?: string;
  locale?: Locale;
  pages: { id: string; title: string; slug: string }[];
  saved?: string;
  settings: PageForgeSettings;
  siteId: string;
}) {
  const labels = getMessages(locale).studio.languages;
  const primary = settings.language ?? "en";
  const alternate: Locale = primary.split("-")[0] === "tr" ? "en" : "tr";
  const translations = settings.translations ?? [];
  const pageTitles = new Map(pages.map((page) => [page.id, page.title]));
  const options = pages.map((page) => (
    <SelectItem key={page.id} value={page.id}>
      {page.title}
    </SelectItem>
  ));
  return (
    <main
      className="mx-auto grid w-full max-w-4xl gap-lg px-md py-xl"
      id="admin-content"
      tabIndex={-1}
    >
      <Button className="w-fit" href={sitePath(siteId)} variant="link">
        {settings.title}
      </Button>
      <div>
        <h1 className="text-3xl font-semibold">{labels.title}</h1>
        <p>
          {format(labels.description, { alternate: localeNames[alternate], language: primary })}
        </p>
        <p className="text-muted-foreground">{labels.draft}</p>
      </div>
      {saved && <p role="status">{labels.saved}</p>}
      {error && <p role="alert">{labels.error}</p>}
      {translations.length > 0 && (
        <ul className="grid gap-sm">
          {translations.map(({ sourcePageId, pageId, locale }) => (
            <li
              className="flex flex-wrap items-center gap-md rounded-xl border border-border p-md"
              key={pageId}
            >
              <span>
                {pageTitles.get(sourcePageId) ?? labels.archived} → {localeNames[locale]}
              </span>
              {pageTitles.has(pageId) && (
                <Button href={pagePath(siteId, pageId)} variant="outline">
                  {format(labels.edit, { title: pageTitles.get(pageId) ?? "" })}
                </Button>
              )}
              <form action={action}>
                <input name="sourcePageId" type="hidden" value={sourcePageId} />
                <input name="locale" type="hidden" value={locale} />
                <input name="pageId" type="hidden" value="" />
                <Button type="submit" variant="ghost">
                  {labels.unlink}
                </Button>
              </form>
            </li>
          ))}
        </ul>
      )}
      {pages.length > 1 ? (
        <form action={action} className="grid gap-md rounded-xl border border-border bg-card p-lg">
          <input name="locale" type="hidden" value={alternate} />
          <Label className="grid gap-xs">
            {labels.source}
            <SelectField defaultValue="" name="sourcePageId" placeholder={labels.choose} required>
              {options}
            </SelectField>
          </Label>
          <Label className="grid gap-xs">
            {labels.translated}
            <SelectField defaultValue="" name="pageId" placeholder={labels.choose} required>
              {pages
                .filter((page) => page.id !== settings.homePageId)
                .map((page) => (
                  <SelectItem key={page.id} value={page.id}>
                    {page.title}
                  </SelectItem>
                ))}
            </SelectField>
          </Label>
          <Button className="w-fit" type="submit">
            {labels.link}
          </Button>
        </form>
      ) : (
        <p>{labels.empty}</p>
      )}
      <Button className="w-fit" href={releasePath(siteId)} variant="outline">
        {labels.review}
      </Button>
    </main>
  );
}
