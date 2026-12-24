import { redirect } from "next/navigation";

import { getMessages } from "@internal/config/i18n";
import { StudioPage } from "@mystudio/ui/studio";

import { InterfaceLanguageForm } from "@/features/account/components/InterfaceLanguageForm";
import { saveStudioLocaleAction } from "@/features/account/services/save-account-locale";
import { getHomeAction } from "@/features/platform/home/get-home-links";
import { getInterfaceLocale } from "@/i18n/get-interface-locale";

export default async function Page() {
  if (!(await getHomeAction()).signedIn) redirect("/login");
  const locale = await getInterfaceLocale("/studio/account");
  return (
    <StudioPage title={getMessages(locale).studio.account.title} width="sm">
      <div className="rounded-xl border border-border bg-card p-lg">
        <InterfaceLanguageForm action={saveStudioLocaleAction} locale={locale} />
      </div>
    </StudioPage>
  );
}
