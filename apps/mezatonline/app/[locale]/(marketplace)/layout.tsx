import { notFound } from "next/navigation";
import type { ReactNode } from "react";

import { hasPilotScope } from "@shared/mezatonline-lib/repositories/pilot-roles";
import { readProfile } from "@shared/mezatonline-lib/repositories/profiles";

import { getMessages, isLocale } from "@mezatonline/i18n";

import { readVerifiedSession } from "@/app/auth/session";
import { MarketplaceAccountControls } from "@/app/layout/header/marketplace-account-controls";
import { PageLayout } from "@/app/layout/page/page-layout";

import { signOutAction } from "../actions";

export default async function MarketplaceLayout({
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
  const accountContext = session
    ? await Promise.all([
        hasPilotScope(session.client, "review_catalog"),
        hasPilotScope(session.client, "review_sellers"),
        readProfile(session.client, session.userId),
      ])
    : null;

  return (
    <PageLayout
      account={
        session && (
          <MarketplaceAccountControls
            email={session.email}
            locale={locale}
            messages={messages}
            reviewCatalog={accountContext?.[0] ?? false}
            reviewSellers={accountContext?.[1] ?? false}
            signOut={signOutAction}
            username={accountContext?.[2].data?.username}
          />
        )
      }
      locale={locale}
      messages={messages}
      signedIn={Boolean(session)}
    >
      {children}
    </PageLayout>
  );
}
