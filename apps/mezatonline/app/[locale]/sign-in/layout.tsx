import { notFound } from "next/navigation";
import type { ReactNode } from "react";

import { getMessages, isLocale } from "@mezatonline/i18n";

import { PageLayout } from "@/app/layout/page/page-layout";

export default async function SignInLayout({
  children,
  params,
}: {
  children: ReactNode;
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;
  if (!isLocale(locale)) notFound();
  return (
    <PageLayout locale={locale} messages={getMessages(locale)} variant="auth">
      {children}
    </PageLayout>
  );
}
