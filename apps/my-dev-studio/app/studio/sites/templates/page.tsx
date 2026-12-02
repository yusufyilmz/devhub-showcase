import { pageForgePageContentSchema } from "@shared/lib/schemas/pageforge";
import { pageForgeStarter } from "@shared/lib/services/pageforge-templates";
import { Button } from "@shared/ui/button";
import { Input } from "@shared/ui/input";
import { Label } from "@shared/ui/label";
import { NativeSelect } from "@shared/ui/native-select";
import { PageForgePageComposition } from "@shared/ui/pageforge";

import { requirePageForgeBuilder } from "@/services/pageforge/builder-access";
import { sitesPath } from "@/services/pageforge/builder-paths";

import { applyStarter } from "../actions";

export default async function PageForgeTemplates({
  searchParams,
}: {
  searchParams: Promise<{ error?: string }>;
}) {
  await requirePageForgeBuilder();
  const { error } = await searchParams;
  const { pages, id, version, label } = pageForgeStarter;
  const navigationLabels = Object.fromEntries(pages.map((page) => [page.id, page.document.title]));
  return (
    <main
      className="mx-auto grid w-full max-w-5xl gap-lg px-md py-xl"
      id="admin-content"
      tabIndex={-1}
    >
      <div>
        <Button href={sitesPath} variant="link">
          All sites
        </Button>
        <h1 className="text-3xl font-semibold">{label}</h1>
      </div>
      <form
        action={applyStarter}
        className="grid max-w-lg gap-sm rounded-xl border border-border bg-card p-lg"
      >
        <Input name="template" type="hidden" value={`${id}@${version}`} />
        {error && (
          <p role="alert">
            {error === "duplicate"
              ? "Choose a different site handle."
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
              <Input defaultChecked name="page" type="checkbox" unstyled value={page.key} />
              {page.document.title}
            </Label>
          ))}
        </fieldset>
        <Label className="grid gap-xs">
          Homepage
          <NativeSelect defaultValue="intro" name="home">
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
            navigationLabels={navigationLabels}
            pageId={page.id}
            settings={{
              homePageId: pages[0].id,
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
