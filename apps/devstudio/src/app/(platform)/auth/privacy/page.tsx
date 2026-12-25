import type { Metadata } from "next";

import { getMessages } from "@internal/config/i18n";

import { LegalPage } from "@/components/platform/legal/LegalPage";
import { getInterfaceLocale } from "@/lib/i18n/get-interface-locale";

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
