import { notFound } from "next/navigation";

import { lotSlug } from "@shared/mezatonline-lib/services/auction";

import { getMessages, isLocale, type Locale } from "@mezatonline/i18n";

import { localTestLoginEnabled } from "@/app/auth/local-test-login";
import { googleAuthOrigin } from "@/app/auth/oauth";
import { SignInPage } from "@/app/views/sign-in/sign-in-page";

import { signIn, signInWithGoogle, signInWithLocalTest } from "../actions";

export default async function SignInRoute({
  params,
  searchParams,
}: {
  params: Promise<{ locale: string }>;
  searchParams: Promise<{ auth?: string; lot?: string }>;
}) {
  const { locale: raw } = await params;
  if (!isLocale(raw)) notFound();
  const locale: Locale = raw;
  const search = await searchParams;
  const lot = lotSlug(search.lot);

  return (
    <SignInPage
      authFailed={search.auth === "failed"}
      googleEnabled={Boolean(googleAuthOrigin())}
      locale={locale}
      localTestLogin={localTestLoginEnabled()}
      lot={lot}
      messages={getMessages(locale)}
      signIn={signIn}
      signInWithGoogle={signInWithGoogle}
      signInWithLocalTest={signInWithLocalTest}
    />
  );
}
