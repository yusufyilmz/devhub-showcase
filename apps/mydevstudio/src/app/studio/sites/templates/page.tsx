import { getMessages } from "@internal/config/i18n";
import {
  type PageForgeStarter,
  pageForgeStarter,
  pageForgeStarters,
  pageForgeTemplateKey,
} from "@internal/pageforge/templates";
import {
  StarterApplyForm,
  StarterGallery,
  TemplateLivePreview,
} from "@internal/pageforge/templates/ui";
import { pageForgePageContentSchema } from "@internal/types";
import { Button } from "@mydevstudio/ui/button";

import { requirePageForgeBuilder } from "../../../../features/pageforge/access/builder-access";
import { sitesPath } from "../../../../features/pageforge/routes";
import { getInterfaceLocale } from "../../../../i18n/get-interface-locale";
import { applyStarter } from "../actions";

export default async function PageForgeTemplates({
  searchParams,
}: {
  searchParams: Promise<{ preview?: string; starter?: string }>;
}) {
  await requirePageForgeBuilder();
  const { preview, starter: selected } = await searchParams;
  if (!selected && !preview) return <StarterGallery sitesPath={sitesPath} />;
  const locale = await getInterfaceLocale(sitesPath);
  const starter: PageForgeStarter | undefined =
    selected === undefined ? pageForgeStarter : pageForgeStarters.find(({ id }) => id === selected);
  if (!starter) {
    const labels = getMessages(locale).studio.sites;
    return (
      <main className="mx-auto grid max-w-xl gap-md px-md py-xl" id="admin-content" tabIndex={-1}>
        <p role="alert">{labels.missingTemplate}</p>
        <Button className="w-fit" href={`${sitesPath}/templates`}>
          {labels.browse}
        </Button>
      </main>
    );
  }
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
  return (
    <StarterGallery selected={starter.id} sitesPath={sitesPath}>
      <StarterApplyForm
        action={applyStarter.bind(null, key)}
        key={key}
        locale={locale}
        pages={pages.map(({ document, key: pageKey, optional }) => ({
          key: pageKey,
          optional,
          title: document.title,
        }))}
        requestId={crypto.randomUUID()}
      />
    </StarterGallery>
  );
}
