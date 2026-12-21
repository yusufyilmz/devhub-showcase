import { redirect } from "next/navigation";

import { getMessages } from "@internal/config/i18n";

import { InterfaceLanguageForm } from "@/features/account/components/InterfaceLanguageForm";
import { saveStudioLocaleAction } from "@/features/account/services/save-account-locale";
import { getHomeAction } from "@/features/platform/home/get-home-links";
import { getInterfaceLocale } from "@/i18n/get-interface-locale";

export default async function Page() {
  if (!(await getHomeAction()).signedIn) redirect("/login");
  const locale = await getInterfaceLocale("/studio/account");
  return (
    <main
      className="mx-auto grid w-full max-w-xl gap-lg px-md py-xl"
      id="admin-content"
      tabIndex={-1}
    >
      <h1 className="text-3xl font-semibold">{getMessages(locale).studio.account.title}</h1>
      <div className="rounded-xl border border-border bg-card p-lg">
        <InterfaceLanguageForm action={saveStudioLocaleAction} locale={locale} />
      </div>
    </main>
  );
}
