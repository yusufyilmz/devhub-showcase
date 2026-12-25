import { env } from "@internal/config/env";
import { MemoryCacheClient, RedisCacheClient } from "@mystudio/services/cache";
import { RateLimiter } from "@mystudio/services/rate-limiter";

import { counterId } from "./counter-id";

const localStore = new MemoryCacheClient();

function requestStore() {
  const { REDIS_TOKEN: token, REDIS_URL: url, VERCEL_ENV: deployment } = env;
  if (token && url) return new RedisCacheClient({ keyPrefix: "mystudio:requests", token, url });
  if (
    deployment === "production" ||
    deployment === "preview" ||
    env.NODE_ENV === "production" ||
    token ||
    url
  )
    throw new Error("Request limits unavailable.");
  return localStore;
}

async function allowRequest(
  scope: string,
  address: string,
  seconds: number,
  clientLimit: number,
  account?: string,
) {
  const store = requestStore();
  try {
    await new RateLimiter(store, clientLimit, seconds).isAllowed(
      `${scope}:client:${counterId(address)}`,
    );
    if (account !== undefined)
      await new RateLimiter(store, 5, seconds).isAllowed(`${scope}:account:${counterId(account)}`);
    return true;
  } catch (error) {
    if (error instanceof Error && error.message === "rate_limited") return false;
    throw error;
  }
}

export function allowPasswordSignIn(address: string, email: string) {
  return allowRequest("sign-in", address, 900, 20, email.trim().toLowerCase());
}

/** Studio quotas and attempt limits */
export function allowBillingSession(address: string, account: string) {
  return allowRequest("billing", address, 60, 20, account);
}

export function allowPricing(address: string) {
  return allowRequest("pricing", address, 60, 30);
}
