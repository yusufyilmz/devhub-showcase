import { env } from "@internal/config/env";
import type { Database } from "@internal/types/supabase";
import { createClient as createAuthClient } from "@mydevstudio/services/auth/server";

export const createClient = () => createAuthClient<Database>(env);
