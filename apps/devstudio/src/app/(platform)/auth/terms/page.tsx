import type { Metadata } from "next";

import { getMessages } from "@internal/config/i18n";

import { LegalPage } from "@/components/platform/legal/LegalPage";
import { getInterfaceLocale } from "@/lib/i18n/get-interface-locale";

export async function generateMetadata(): Promise<Metadata> {
  const { terms } = getMessages(await getInterfaceLocale("/auth/terms")).legal;
  return {
    alternates: { canonical: "/auth/terms" },
    description: terms.description,
    title: `${terms.title} | MyDevStudio`,
  };
}

export default async function TermsPage() {
  return <LegalPage locale={await getInterfaceLocale("/auth/terms")} policy="terms" />;
}
