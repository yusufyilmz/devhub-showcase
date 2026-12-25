import type { Metadata } from "next";
import Image from "next/image";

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
        // The file has transparent margins, so it grows past the column to line up with the copy.
        <Image
          alt=""
          className="h-auto w-full max-w-md justify-self-center min-[900px]:-my-4 min-[900px]:-ms-[8%] min-[900px]:w-[117%] min-[900px]:max-w-none min-[900px]:justify-self-start motion-safe:motion-fade [--motion-fade-duration:580ms] [[data-animation=none]_&]:animate-none"
          height={941}
          sizes="(max-width: 899px) 448px, 592px"
          src="/login/portfolio-orbit.webp"
          width={1672}
        />
      }
    />
  );
}
