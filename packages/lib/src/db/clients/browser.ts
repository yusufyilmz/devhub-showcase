import { env } from "@internal/config/env";
import type { Database } from "@internal/types/supabase";
import { createClient as createAuthClient } from "@mystudio/services/auth/client";

export const createClient = () => createAuthClient<Database>(env);
