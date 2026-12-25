import type { Metadata } from "next";

import { getMessages } from "@internal/config/i18n";
import { urls } from "@internal/config/urls";
import { supabaseConfigured } from "@mystudio/services/auth/config";
import { localTestLoginEnabled } from "@mystudio/services/auth/login";
import { googleAuthOrigin } from "@mystudio/services/auth/oauth";
import { SiteLoginScreen } from "@mystudio/ui/site-login";

import { appConfig } from "@/config/index";
import { env } from "@/env";
import { pageForgeCreationReturn } from "@/features/pageforge/access/creation-return";
import { getInterfaceLocale } from "@/i18n/get-interface-locale";

import { signInWithGoogle } from "./actions";

export const metadata: Metadata = {
  robots: { follow: false, index: false },
};

export default async function LoginPage({
  searchParams,
}: {
  searchParams: Promise<{ error?: string; next?: string }>;
}) {
  const { error, next } = await searchParams;
  const { login, legal } = getMessages(await getInterfaceLocale("/login"));
  const googleEnabled =
    supabaseConfigured(env) &&
    (!env.GOOGLE_AUTH_ORIGIN || !!googleAuthOrigin(env.GOOGLE_AUTH_ORIGIN));

  return (
    <SiteLoginScreen
      authFailed={error === "failed"}
      contentId="admin-content"
      errorCode={error}
      googleAction={
        googleEnabled ? signInWithGoogle.bind(null, pageForgeCreationReturn(next)) : undefined
      }
      labels={login.form}
      legal={{
        and: legal.and,
        googleNotice: legal.googleNotice,
        notice: legal.notice,
        privacy: { title: legal.privacy.title },
        terms: { title: legal.terms.title },
      }}
      routes={{
        backHref: "/",
        localTestEndpoint: localTestLoginEnabled(env)
          ? appConfig.routes.localTestLoginApi
          : undefined,
        privacyHref: appConfig.routes.privacy,
        sessionEndpoint: urls.auth.session(),
        successPath: "/studio",
        termsHref: appConfig.routes.terms,
      }}
      // The page header already carries the brand and the theme switch.
      showBrandRow={false}
      siteText={login.siteLoginScreen.mystudio}
      visual={
        <div
          aria-hidden="true"
          className="aspect-video w-full max-w-md justify-self-center bg-[url('/login/mystudio.svg')] bg-contain bg-center bg-no-repeat [[data-animation=none]_&]:bg-[url('/login/mystudio.svg#still')]"
        />
      }
    />
  );
}
