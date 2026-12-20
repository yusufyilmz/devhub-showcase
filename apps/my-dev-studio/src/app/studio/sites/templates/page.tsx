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

import { requirePageForgeBuilder } from "@/features/pageforge/access/builder-access";
import { sitesPath } from "@/features/pageforge/routes";

import { applyStarter } from "../actions";

export default async function PageForgeTemplates({
  searchParams,
}: {
  searchParams: Promise<{ preview?: string; starter?: string }>;
}) {
  await requirePageForgeBuilder();
  const { preview, starter: selected } = await searchParams;
  if (!selected && !preview) return <StarterGallery sitesPath={sitesPath} />;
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
  return (
    <StarterGallery selected={starter.id} sitesPath={sitesPath}>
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
    </StarterGallery>
  );
}
