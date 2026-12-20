import { Redis } from "@upstash/redis";

import { env } from "@internal/config/env";

// Check each account window before charging the shared daily budget. Keys retain their first expiry.
const script = `
for i = 1, 3 do
  local count = redis.call('INCR', KEYS[i])
  if count == 1 then redis.call('EXPIRE', KEYS[i], i == 1 and 3600 or 86400) end
  if count > tonumber(ARGV[i]) then return 0 end
end
return 1`;

export async function allowAccountBudget(
  scope: string,
  account: string,
  limits: { hourly: number; daily: number; total: number },
) {
  const redis = new Redis({ token: env.REDIS_TOKEN, url: env.REDIS_URL });
  const result = await redis.eval(
    script,
    [`${scope}:user:${account}`, `${scope}:daily:${account}`, `${scope}:global`],
    [limits.hourly, limits.daily, limits.total],
  );
  return result === 1;
}
