import type { Metadata } from "next";

import { supabaseConfigured } from "@shared/auth/config";
import { localTestLoginEnabled } from "@shared/auth/login";
import { googleAuthOrigin } from "@shared/auth/oauth";
import { urls } from "@shared/config/urls";
import { getMessages } from "@shared/i18n";
import { SiteLoginScreen } from "@shared/ui/site-login";
import { ThemeToggle } from "@shared/ui/theme-toggle";

import { env } from "@/env";
import { pageForgeCreationReturn } from "@/features/pageforge/access/creation-return";
import { getInterfaceLocale } from "@/lib/i18n/get-interface-locale";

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
  const { login, legal, chat, home } = getMessages(await getInterfaceLocale("/login"));
  const { hide, show, settings } = chat.companion;
  const site = "my-dev-studio";
  const googleEnabled = supabaseConfigured() && (!env.GOOGLE_AUTH_ORIGIN || !!googleAuthOrigin());

  return (
    <SiteLoginScreen
      authFailed={error === "failed"}
      brandActions={
        <ThemeToggle
          companionLabels={{ hide, settings, show }}
          labels={{ dark: home.homeHeader.switchToDark, light: home.homeHeader.switchToLight }}
        />
      }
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
        localTestEndpoint: localTestLoginEnabled() ? "/api/auth/local-test" : undefined,
        privacyHref: "/auth/privacy",
        sessionEndpoint: urls.auth.session(),
        successPath: "/studio",
        termsHref: "/auth/terms",
      }}
      siteText={login.siteLoginScreen[site]}
    />
  );
}
