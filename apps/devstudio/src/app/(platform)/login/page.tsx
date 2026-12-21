import type { Metadata } from "next";

import { getMessages } from "@internal/config/i18n";
import { urls } from "@internal/config/urls";
import { supabaseConfigured } from "@mystudio/services/auth/config";
import { localTestLoginEnabled } from "@mystudio/services/auth/login";
import { googleAuthOrigin } from "@mystudio/services/auth/oauth";
import { SiteLoginScreen } from "@mystudio/ui/site-login";
import { ThemeToggle } from "@mystudio/ui/theme-toggle";

import { env } from "@/env";
import { pageForgeCreationReturn } from "@/features/pageforge/access/creation-return";
import { getInterfaceLocale } from "@/i18n/get-interface-locale";

import { appConfig } from "../../../config";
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
  const googleEnabled =
    supabaseConfigured(env) &&
    (!env.GOOGLE_AUTH_ORIGIN || !!googleAuthOrigin(env.GOOGLE_AUTH_ORIGIN));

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
        localTestEndpoint: localTestLoginEnabled(env)
          ? appConfig.routes.localTestLoginApi
          : undefined,
        privacyHref: appConfig.routes.privacy,
        sessionEndpoint: urls.auth.session(),
        successPath: "/studio",
        termsHref: appConfig.routes.terms,
      }}
      siteText={login.siteLoginScreen.mystudio}
    />
  );
}
