import { notFound } from "next/navigation";

import { pageForgeIdSchema } from "@internal/types";

import { premiumAiConfigured } from "@/features/billing/services/server";
import { SiteAssistant } from "@/features/pageforge/assistant/SiteAssistant";

import { requirePageForgeBuilder } from "../../../../../features/pageforge/access/builder-access";
import { siteAssistantPath } from "../../../../../features/pageforge/routes";
import { getInterfaceLocale } from "../../../../../i18n/get-interface-locale";

type Drafts = Awaited<ReturnType<typeof requirePageForgeBuilder>>;

async function sectionTargets(drafts: Drafts, siteId: string, pageId: string) {
  const snapshot = await drafts.readBuilderRecord({ kind: "page", recordId: pageId, siteId });
  // A saved design owns its own editing session. Never target its underlying original.
  if (snapshot) return null;
  const page = await drafts.readPreview({ pageId, siteId });
  if (!page) notFound();
  const { document, sections } = page.content;
  if (document.schemaVersion !== 1) return null;
  return document.placements.flatMap(({ id, sectionId }) => {
    const item = sections.find((section) => section.id === sectionId)?.document;
    if (!item) return [];
    const title =
      item.kind === "composition"
        ? (item.header?.title ?? item.name)
        : item.kind === "cta"
          ? item.label
          : item.heading;
    return [{ id, title: title || item.kind }];
  });
}

export default async function SiteAssistantPage({
  params,
  searchParams,
}: {
  params: Promise<{ siteId: string }>;
  searchParams: Promise<{ pageId?: string }>;
}) {
  const drafts = await requirePageForgeBuilder();
  const scope = pageForgeIdSchema.safeParse((await params).siteId);
  if (!scope.success) notFound();
  const siteId = scope.data;
  const site = await drafts.readSite(siteId);
  if (!site) notFound();
  const pages = await drafts.listPages(siteId);
  const { pageId } = await searchParams;
  if (pageId !== undefined && !pages.some((page) => page.id === pageId)) notFound();
  const enabled = premiumAiConfigured();
  const sections = enabled && pageId ? await sectionTargets(drafts, siteId, pageId) : null;
  return (
    <SiteAssistant
      enabled={enabled}
      locale={await getInterfaceLocale(siteAssistantPath(siteId))}
      pageId={pageId}
      pages={pages}
      sections={sections}
      site={{ id: siteId, title: site.settings.title }}
    />
  );
}
