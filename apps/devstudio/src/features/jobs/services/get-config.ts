import { z } from "zod";

import { env as sharedEnv } from "@internal/config/env";

import { env } from "@/env";

export function jobStorageSettings() {
  return {
    serviceRoleKey: env.SUPABASE_SERVICE_ROLE_KEY,
    url: env.NEXT_PUBLIC_SUPABASE_URL,
  };
}

export function jobProviders() {
  return {
    adzuna:
      env.ADZUNA_APP_ID && env.ADZUNA_APP_KEY
        ? { appId: env.ADZUNA_APP_ID, key: env.ADZUNA_APP_KEY }
        : undefined,
    joobleKeys: z
      .record(z.string().regex(/^[a-z]{2}$/), z.string().min(1))
      .parse(JSON.parse(env.JOOBLE_COUNTRY_KEYS ?? "{}")),
  };
}

export function jobsPushConfig() {
  const {
    JOB_PUSH_SUBJECT: subject,
    JOB_PUSH_PUBLIC_KEY: publicKey,
    JOB_PUSH_PRIVATE_KEY: privateKey,
  } = env;
  return subject && publicKey && privateKey ? { privateKey, publicKey, subject } : null;
}

export function providerDailyLimit(source: "adzuna" | "jooble") {
  return Math.min(
    100_000,
    Number((source === "adzuna" ? env.ADZUNA_DAILY_LIMIT : env.JOOBLE_DAILY_LIMIT) ?? 100),
  );
}

export function jobAlertConfig() {
  const domain = env.JOB_ALERT_DOMAIN?.trim().toLowerCase();
  const secret = env.JOB_ALERT_RELAY_SECRET;
  return domain &&
    /^(?:[a-z0-9](?:[a-z0-9-]{0,61}[a-z0-9])?\.)+[a-z]{2,63}$/.test(domain) &&
    secret &&
    secret.length >= 32
    ? { domain, secret }
    : null;
}

export function adzunaCacheTtl() {
  return Math.min(86_400, Number(env.ADZUNA_CACHE_TTL_SECONDS ?? 14_400));
}

export function chatgptImportEnabled() {
  return sharedEnv.JOBS_CHATGPT_IMPORT !== "false";
}

export function adzunaCacheEnabled() {
  return Boolean(env.REDIS_URL && env.REDIS_TOKEN && adzunaCacheTtl());
}
