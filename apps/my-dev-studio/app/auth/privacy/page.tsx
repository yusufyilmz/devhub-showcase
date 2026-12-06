import type { Metadata } from "next";

import { getMessages } from "@shared/i18n";

import { getInterfaceLocale } from "@/services/i18n/get-interface-locale";
import { LegalPage } from "@/views/legal/LegalPage";

export async function generateMetadata(): Promise<Metadata> {
  const { privacy } = getMessages(await getInterfaceLocale("/auth/privacy")).legal;
  return {
    alternates: { canonical: "/auth/privacy" },
    description: privacy.description,
    title: `${privacy.title} | MyDevStudio`,
  };
}

export default async function PrivacyPage() {
  return <LegalPage locale={await getInterfaceLocale("/auth/privacy")} policy="privacy" />;
}
