import { createAppEnv } from "@internal/config/env";

export const env = createAppEnv({ requireHostedRedis: true });
