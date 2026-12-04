import { env } from "@shared/env";

type LocalTestEnv = {
  LOCAL_TEST_EMAIL?: string;
  LOCAL_TEST_LOGIN?: string;
  LOCAL_TEST_PASSWORD?: string;
  NEXT_PUBLIC_SUPABASE_URL?: string;
  NODE_ENV?: typeof env.NODE_ENV;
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

function readLocalTestEnv(): LocalTestEnv {
  return {
    LOCAL_TEST_EMAIL: env.LOCAL_TEST_EMAIL,
    LOCAL_TEST_LOGIN: env.LOCAL_TEST_LOGIN,
    LOCAL_TEST_PASSWORD: env.LOCAL_TEST_PASSWORD,
    NEXT_PUBLIC_SUPABASE_URL: env.NEXT_PUBLIC_SUPABASE_URL,
    NODE_ENV: env.NODE_ENV,
  };
}

/** Opt-in local Supabase shortcut for development only. */
export function localTestLoginEnabled(environment: LocalTestEnv = readLocalTestEnv()): boolean {
  if (environment.NODE_ENV !== "development" || environment.LOCAL_TEST_LOGIN !== "true") {
    return false;
  }
  const supabaseUrl = environment.NEXT_PUBLIC_SUPABASE_URL;
  return Boolean(supabaseUrl && isLoopbackSupabaseUrl(supabaseUrl));
}

export function localTestLoginCredentials(
  environment: LocalTestEnv = readLocalTestEnv(),
): { email: string; password: string } | null {
  if (!localTestLoginEnabled(environment)) return null;
  const email = environment.LOCAL_TEST_EMAIL?.trim();
  const password = environment.LOCAL_TEST_PASSWORD;
  if (!email || !password) return null;
  return { email, password };
}

/** The shortcut also requires a same-origin loopback request. */
export function localTestLoginRequestAllowed(
  request: Request,
  environment: LocalTestEnv = readLocalTestEnv(),
): boolean {
  if (!localTestLoginEnabled(environment)) return false;
  try {
    const origin = request.headers.get("origin");
    return (
      isLoopbackSupabaseUrl(request.url) &&
      origin !== null &&
      new URL(origin).origin === new URL(request.url).origin
    );
  } catch {
    return false;
  }
}
