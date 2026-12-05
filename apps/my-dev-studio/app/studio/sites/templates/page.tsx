import { pageForgePageContentSchema } from "@shared/lib/schemas/pageforge";
import {
  pageForgeStarter,
  pageForgeStarterCategories,
  pageForgeStarters,
  pageForgeTemplateKey,
} from "@shared/lib/services/pageforge-templates";
import { Button } from "@shared/ui/button";
import { Checkbox } from "@shared/ui/checkbox";
import { Input } from "@shared/ui/input";
import { Label } from "@shared/ui/label";
import { NativeSelect } from "@shared/ui/native-select";
import { PageForgePageComposition } from "@shared/ui/pageforge";
import { StudioButton } from "@shared/ui/studio-button";

import { requirePageForgeBuilder } from "@/services/pageforge/builder-access";
import { sitesPath } from "@/services/pageforge/builder-paths";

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
  searchParams: Promise<{ error?: string; starter?: string }>;
}) {
  await requirePageForgeBuilder();
  const { error, starter: selected } = await searchParams;
  const starter = pageForgeStarters.find(({ id }) => id === selected) ?? pageForgeStarter;
  const { pages, label } = starter;
  const navigationLabels = Object.fromEntries(pages.map((page) => [page.id, page.document.title]));
  return (
    <main
      className="mx-auto grid w-full max-w-5xl gap-lg px-md py-xl"
      id="admin-content"
      tabIndex={-1}
    >
      <div>
        <StudioButton href={sitesPath} variant="link">
          All sites
        </StudioButton>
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
                <StudioButton
                  aria-current={entry.id === starter.id ? "page" : undefined}
                  href={`${sitesPath}/templates?starter=${entry.id}`}
                  key={entry.id}
                  variant={entry.id === starter.id ? "default" : "outline"}
                >
                  {entry.label}
                </StudioButton>
              ))}
            </div>
          </div>
        ))}
      </nav>
      <form
        action={applyStarter}
        className="grid max-w-lg gap-sm rounded-xl border border-border bg-card p-lg"
      >
        <Input name="template" type="hidden" value={pageForgeTemplateKey(starter)} />
        <Input name="requestId" type="hidden" value={crypto.randomUUID()} />
        {error && (
          <p role="alert">
            {error === "duplicate"
              ? "Choose a different site handle."
              : error === "capacity"
                ? "Your site limit has been reached. Existing drafts remain editable."
                : "Select a homepage from included pages and check your available site capacity."}
          </p>
        )}
        <Label className="grid gap-xs">
          Site name
          <Input maxLength={120} name="title" required />
        </Label>
        <Label className="grid gap-xs">
          Site handle
          <Input maxLength={50} minLength={3} name="handle" required />
        </Label>
        <fieldset className="grid gap-xs">
          <legend>Pages to include</legend>
          {pages.map((page) => (
            <Label className="flex items-center gap-xs" key={page.key}>
              <Checkbox defaultChecked name="page" value={page.key} />
              {page.document.title}
            </Label>
          ))}
        </fieldset>
        <Label className="grid gap-xs">
          Homepage
          <NativeSelect defaultValue={pages[0]?.key} name="home">
            {pages.map((page) => (
              <option key={page.key} value={page.key}>
                {page.document.title}
              </option>
            ))}
          </NativeSelect>
        </Label>
        <div>
          <Button type="submit">Create site from template</Button>
        </div>
      </form>
      {pages.map((page) => (
        <section
          className="overflow-hidden rounded-xl border border-border"
          id={`starter-${page.key}`}
          key={page.key}
        >
          <PageForgePageComposition
            content={pageForgePageContentSchema.parse({
              document: page.document,
              sections: page.sections,
            })}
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
