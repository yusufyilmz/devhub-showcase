import { Redis } from "@upstash/redis";

import { env } from "@internal/config/env";

// Holds expire if a worker disappears. Committed request IDs last through the UTC day.
// Redis stores counters and opaque request IDs only, never prompts or replies.
const script = `
local now=tonumber(ARGV[3])
local op=ARGV[1]
local id=ARGV[2]
redis.call('ZREMRANGEBYSCORE',KEYS[1],'-inf',now)
local left=2-redis.call('ZCARD',KEYS[1])
local existing=redis.call('ZSCORE',KEYS[1],id)
if op=='read' then return left end
if op=='reserve' then
 if existing then return -2 end
 if left<=0 then return -1 end
 local personal=redis.call('INCR',KEYS[3])
 if personal==1 then redis.call('EXPIRE',KEYS[3],86400) end
 if personal>10 then return -2 end
 local attempts=redis.call('INCR',KEYS[2])
 if attempts==1 then redis.call('EXPIRE',KEYS[2],86400) end
 if attempts>500 then return -2 end
 redis.call('ZADD',KEYS[1],now+90000,id)
 redis.call('EXPIRE',KEYS[1],86500)
 return left-1
end
if not existing or existing=='+inf' or existing=='inf' then return -2 end
if op=='release' then redis.call('ZREM',KEYS[1],id) return left+1 end
if op=='commit' then redis.call('ZADD',KEYS[1],'+inf',id) return left end
return -2`;

export async function freeChatAllowance(
  account: string,
  op: "read" | "reserve" | "release" | "commit",
  id = "",
  started = Date.now(),
) {
  const redis = new Redis({ token: env.REDIS_TOKEN, url: env.REDIS_URL });
  const day = new Date(started).toISOString().slice(0, 10);
  const key = `mydevstudio:free-chat:${day}`;
  const value = await redis.eval(
    script,
    [`${key}:${account}`, `${key}:global`, `${key}:attempts:${account}`],
    [op, id, Date.now()],
  );
  if (typeof value !== "number" || !Number.isInteger(value) || value > 2)
    throw new Error("Chat allowance unavailable");
  return value;
}
