import type { Metadata } from "next";

import { supabaseConfigured } from "@shared/auth/config";
import { localTestLoginEnabled } from "@shared/auth/login";
import { googleAuthOrigin } from "@shared/auth/oauth";
import { SiteLoginScreen } from "@shared/ui_old/site-login";
import { ThemeToggle } from "@shared/ui_old/theme";

import { env } from "@/env";
import { pageForgeCreationReturn } from "@/services/pageforge/creation-return";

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
  const googleEnabled = supabaseConfigured() && (!env.GOOGLE_AUTH_ORIGIN || !!googleAuthOrigin());

  return (
    <SiteLoginScreen
      authFailed={error === "failed"}
      brandActions={<ThemeToggle />}
      errorCode={error}
      googleEnabled={googleEnabled}
      localTestLogin={localTestLoginEnabled()}
      signInWithGoogle={signInWithGoogle.bind(null, pageForgeCreationReturn(next))}
      site="my-dev-studio"
    />
  );
}
