import { createEnv } from "@t3-oss/env-nextjs";
import { z } from "zod";

import { supabasePublicEnv } from "./supabase-public";

const label = /^[a-zA-Z0-9._-]{1,80}$/;

/** Alert context for safe operational events. A missing URL discards delivery. */
export function telemetryContext() {
  const destination = process.env.MEZATONLINE_ALERT_URL;
  const environment = process.env.MEZATONLINE_ENVIRONMENT || process.env.NODE_ENV || "local";
  const release = process.env.MEZATONLINE_RELEASE || process.env.GITHUB_SHA || "unknown";
  return {
    destination: destination?.startsWith("https://") ? destination : undefined,
    environment: label.test(environment) ? environment : "local",
    release: label.test(release) ? release : "unknown",
  };
}

export function createAppEnv() {
  return createEnv({
    client: supabasePublicEnv,
    emptyStringAsUndefined: true,
    experimental__runtimeEnv: {
      NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY: process.env.NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY,
      NEXT_PUBLIC_SUPABASE_URL: process.env.NEXT_PUBLIC_SUPABASE_URL,
      NODE_ENV: process.env.NODE_ENV,
    },
    server: {
      LOCAL_TEST_EMAIL: z.string().optional(),
      LOCAL_TEST_LOGIN: z.string().optional(),
      LOCAL_TEST_PASSWORD: z.string().optional(),
      MEZATONLINE_AUTH_ORIGIN: z.string().optional(),
    },
    shared: {
      NODE_ENV: z.enum(["development", "test", "production"]).default("development"),
    },
  });
}

type AppEnv = ReturnType<typeof createAppEnv>;
let current: AppEnv | undefined;
const readAgain = process.env.NODE_ENV === "test";

export const env: AppEnv = new Proxy({} as AppEnv, {
  get(_target, key: keyof AppEnv) {
    if (readAgain) return createAppEnv()[key];
    current ??= createAppEnv();
    return current[key];
  },
});
