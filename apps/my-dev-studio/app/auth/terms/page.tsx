import type { Metadata } from "next";

import { getMessages } from "@shared/i18n";

import { getInterfaceLocale } from "@/services/i18n/get-interface-locale";
import { LegalPage } from "@/views/legal/LegalPage";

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
