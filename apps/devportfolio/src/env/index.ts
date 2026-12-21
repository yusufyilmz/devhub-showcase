import { z } from "zod";

import { createAppEnv } from "@internal/config/env";

function origin(value: string) {
  const url = URL.parse(value);
  if (!url || (value !== url.origin && value !== `${url.origin}/`))
    throw new Error("An application origin must contain only a scheme, host and optional port.");
  const loopback = ["localhost", "127.0.0.1", "[::1]"].includes(url.hostname);
  if (url.protocol !== "https:" && !(loopback && url.protocol === "http:"))
    throw new Error("Use HTTPS for non-local application origins.");
  return url.origin;
}

export function applicationOrigins(
  author = "http://127.0.0.1:3002",
  studio = "http://127.0.0.1:3001",
  hosted = false,
) {
  const MYDEVPORTFOLIO_ORIGIN = origin(author);
  const MYDEVSTUDIO_ORIGIN = origin(studio);
  if (MYDEVPORTFOLIO_ORIGIN === MYDEVSTUDIO_ORIGIN)
    throw new Error("Configure distinct authoring and public origins.");
  if (
    hosted &&
    !(MYDEVPORTFOLIO_ORIGIN.startsWith("https:") && MYDEVSTUDIO_ORIGIN.startsWith("https:"))
  )
    throw new Error("Specify HTTPS origins for both apps in hosted environments.");
  return { MYDEVPORTFOLIO_ORIGIN, MYDEVSTUDIO_ORIGIN };
}

const config = createAppEnv({ requireHostedRedis: true });
export const env = {
  NEXT_PUBLIC_SUPABASE_ANON_KEY: config.NEXT_PUBLIC_SUPABASE_ANON_KEY,
  NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY: config.NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY,
  NEXT_PUBLIC_SUPABASE_URL: config.NEXT_PUBLIC_SUPABASE_URL
    ? origin(config.NEXT_PUBLIC_SUPABASE_URL)
    : undefined,
  VERCEL_ENV: config.VERCEL_ENV,
  ...applicationOrigins(
    process.env.MYDEVPORTFOLIO_ORIGIN,
    process.env.MYDEVSTUDIO_ORIGIN,
    config.VERCEL_ENV === "preview" || config.VERCEL_ENV === "production",
  ),
  STUDIO_PUBLICATION_SCHEDULER_ENABLED:
    z.enum(["true", "false"]).optional().parse(process.env.STUDIO_PUBLICATION_SCHEDULER_ENABLED) ===
    "true",
};

export function portfolioAccessConfiguration() {
  return {
    secret: config.SUPABASE_SERVICE_ROLE_KEY,
    url: env.NEXT_PUBLIC_SUPABASE_URL,
  };
}
