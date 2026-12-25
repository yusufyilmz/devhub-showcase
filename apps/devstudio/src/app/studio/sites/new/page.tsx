import { CreatePageForm } from "@internal/pageforge/site-builder";
import { CreateSiteScreen } from "@internal/pageforge/templates/ui";

import { getInterfaceLocale } from "@/lib/i18n/get-interface-locale";
import { requirePageForgeBuilder } from "@/lib/pageforge/access/builder-access";
import { newSitePath, sitesPath } from "@/lib/pageforge/routes";

import { createPageFromTitle } from "../actions";

export default async function Page({
  searchParams,
}: {
  searchParams: Promise<{ editor?: string }>;
}) {
  await requirePageForgeBuilder(newSitePath);
  const { editor } = await searchParams;
  const locale = await getInterfaceLocale(newSitePath);
  // Trial switch for the simple editor. Without it the title-only form stays as it is.
  if (editor === "simple") {
    return (
      <CreateSiteScreen
        action={createPageFromTitle.bind(null, null)}
        locale={locale}
        requestId={crypto.randomUUID()}
        sitesPath={sitesPath}
      />
    );
  }
  return (
    <CreatePageForm
      action={createPageFromTitle.bind(null, null)}
      back="/studio"
      locale={locale}
      requestId={crypto.randomUUID()}
    />
  );
}
