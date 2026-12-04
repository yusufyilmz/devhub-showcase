import type { Metadata } from "next";

import { supabaseConfigured } from "@shared/auth/config";
import { localTestLoginEnabled } from "@shared/auth/login";
import { googleAuthOrigin } from "@shared/auth/oauth";
import { ThemeToggle } from "@shared/ui/components";
import { SiteLoginScreen } from "@shared/ui/site-login";

import { env } from "@/env";

import { signInWithGoogle } from "./actions";

export const metadata: Metadata = {
  robots: { follow: false, index: false },
};

export default async function LoginPage({
  searchParams,
}: {
  searchParams: Promise<{ error?: string }>;
}) {
  const { error } = await searchParams;
  const googleEnabled = supabaseConfigured() && (!env.GOOGLE_AUTH_ORIGIN || !!googleAuthOrigin());

  return (
    <SiteLoginScreen
      authFailed={error === "failed"}
      brandActions={<ThemeToggle />}
      errorCode={error}
      googleEnabled={googleEnabled}
      localTestLogin={localTestLoginEnabled()}
      signInWithGoogle={signInWithGoogle}
      site="my-dev-studio"
    />
  );
}
