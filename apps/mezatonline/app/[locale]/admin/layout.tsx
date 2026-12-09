import { notFound } from "next/navigation";
import type { ReactNode } from "react";

import { getMessages, isLocale } from "@mezatonline/i18n";

import { readVerifiedSession } from "@/app/auth/session";
import { MarketplaceAccountControls } from "@/app/layout/header/marketplace-account-controls";
import { PageLayout } from "@/app/layout/page/page-layout";

import { signOutAction } from "../actions";

export default async function AdminLayout({
  children,
  params,
}: {
  children: ReactNode;
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;
  if (!isLocale(locale)) notFound();
  const messages = getMessages(locale);
  const session = await readVerifiedSession();

  return (
    <PageLayout
      account={
        session && (
          <MarketplaceAccountControls
            email={session.email}
            locale={locale}
            messages={messages}
            signOut={signOutAction}
          />
        )
      }
      locale={locale}
      messages={messages}
      signedIn={Boolean(session)}
      variant="admin"
    >
      {children}
    </PageLayout>
  );
}
