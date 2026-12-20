import { CreatePageForm } from "@internal/pageforge/site-builder";

import { requirePageForgeBuilder } from "@/features/pageforge/access/builder-access";
import { newSitePath } from "@/features/pageforge/routes";
import { getInterfaceLocale } from "@/lib/i18n/get-interface-locale";

import { createPageFromTitle } from "../actions";

export default async function Page() {
  await requirePageForgeBuilder(newSitePath);
  return (
    <CreatePageForm
      action={createPageFromTitle.bind(null, null)}
      back="/studio"
      locale={await getInterfaceLocale(newSitePath)}
      requestId={crypto.randomUUID()}
    />
  );
}
