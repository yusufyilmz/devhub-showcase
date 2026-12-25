type LocalTestEnv = {
  LOCAL_TEST_EMAIL?: string;
  LOCAL_TEST_LOGIN?: string;
  LOCAL_TEST_PASSWORD?: string;
  NEXT_PUBLIC_SUPABASE_URL?: string;
  NODE_ENV?: "development" | "production" | "test";
};

function isLoopbackSupabaseUrl(url: string) {
  try {
    const parsed = new URL(url);
    return (
      parsed.protocol === "http:" &&
      (parsed.hostname === "localhost" ||
        parsed.hostname === "127.0.0.1" ||
        parsed.hostname === "[::1]")
    );
  } catch {
    return false;
  }
}

/** Opt-in local Supabase shortcut for development only. */
export function localTestLoginEnabled(environment: LocalTestEnv): boolean {
  if (environment.NODE_ENV !== "development" || environment.LOCAL_TEST_LOGIN !== "true") {
    return false;
  }
  const supabaseUrl = environment.NEXT_PUBLIC_SUPABASE_URL;
  return Boolean(supabaseUrl && isLoopbackSupabaseUrl(supabaseUrl));
}

/** Opt-in local development login with loopback and origin checks */
export function localTestLoginCredentials(
  environment: LocalTestEnv,
): { email: string; password: string } | null {
  if (!localTestLoginEnabled(environment)) return null;
  const email = environment.LOCAL_TEST_EMAIL?.trim();
  const password = environment.LOCAL_TEST_PASSWORD;
  if (!email || !password) return null;
  return { email, password };
}

/** Browser CSRF check only. The development server must bind to loopback. */
export function localTestLoginRequestAllowed(request: Request, environment: LocalTestEnv): boolean {
  if (!localTestLoginEnabled(environment)) return false;
  try {
    const origin = request.headers.get("origin");
    return isLoopbackSupabaseUrl(request.url) && origin === new URL(request.url).origin;
  } catch {
    return false;
  }
}
