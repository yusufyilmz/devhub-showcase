import { format, getMessages, type Locale, localeNames } from "@shared/i18n";
import type { PageForgeSettings } from "@shared/types";
import { Button } from "@shared/ui/button";
import { Label } from "@shared/ui/label";
import { NativeSelect } from "@shared/ui_old/native-select";

import { pagePath, releasePath, sitePath } from "@/services/pageforge/builder-paths";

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
    <option key={page.id} value={page.id}>
      {page.title}
    </option>
  ));
  return (
    <main
      className="mx-auto grid w-full max-w-4xl gap-lg px-md py-xl"
      id="admin-content"
      tabIndex={-1}
    >
      <Button className="w-fit" href={sitePath(siteId)} presentation="expressive" variant="link">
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
                <Button href={pagePath(siteId, pageId)} presentation="expressive" variant="outline">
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
            <NativeSelect defaultValue="" name="sourcePageId" required>
              <option disabled value="">
                {labels.choose}
              </option>
              {options}
            </NativeSelect>
          </Label>
          <Label className="grid gap-xs">
            {labels.translated}
            <NativeSelect defaultValue="" name="pageId" required>
              <option disabled value="">
                {labels.choose}
              </option>
              {pages
                .filter((page) => page.id !== settings.homePageId)
                .map((page) => (
                  <option key={page.id} value={page.id}>
                    {page.title}
                  </option>
                ))}
            </NativeSelect>
          </Label>
          <Button className="w-fit" type="submit">
            {labels.link}
          </Button>
        </form>
      ) : (
        <p>{labels.empty}</p>
      )}
      <Button
        className="w-fit"
        href={releasePath(siteId)}
        presentation="expressive"
        variant="outline"
      >
        {labels.review}
      </Button>
    </main>
  );
}
