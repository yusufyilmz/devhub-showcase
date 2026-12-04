import { getInterfaceLocale } from "@/services/i18n/get-interface-locale";
import { requirePageForgeBuilder } from "@/services/pageforge/builder-access";
import { newSitePath } from "@/services/pageforge/builder-paths";
import { CreatePageForm } from "@/views/pageforge/create-page-form";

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
