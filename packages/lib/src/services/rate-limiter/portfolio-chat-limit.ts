import { Redis } from "@upstash/redis";

import { env } from "@internal/config/env";

import { counterId } from "./counter-id";

const script = `
local visitor = redis.call('INCR', KEYS[1])
if visitor == 1 then redis.call('EXPIRE', KEYS[1], 60) end
if visitor > 10 then return 0 end
local hourly = redis.call('INCR', KEYS[2])
if hourly == 1 then redis.call('EXPIRE', KEYS[2], 3600) end
if hourly > 25 then return 0 end
local daily = redis.call('INCR', KEYS[3])
if daily == 1 then redis.call('EXPIRE', KEYS[3], 86400) end
if daily > 50 then return 0 end
local portfolio = redis.call('INCR', KEYS[4])
if portfolio == 1 then redis.call('EXPIRE', KEYS[4], 3600) end
if portfolio > 100 then return 0 end
local global = redis.call('INCR', KEYS[5])
if global == 1 then redis.call('EXPIRE', KEYS[5], 86400) end
if global > 500 then return 0 end
return 1`;
export async function allowPortfolioChat(profileId: string, address: string) {
  const visitor = counterId(address);
  const redis = new Redis({ token: env.REDIS_TOKEN, url: env.REDIS_URL });
  return (
    (await redis.eval(
      script,
      [
        `mydevstudio:chat:${profileId}:${visitor}`,
        `mydevstudio:chat:hourly:${visitor}`,
        `mydevstudio:chat:daily:${visitor}`,
        `mydevstudio:chat:${profileId}`,
        "mydevstudio:chat:global",
      ],
      [],
    )) === 1
  );
}
