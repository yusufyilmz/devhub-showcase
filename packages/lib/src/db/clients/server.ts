import { createClient as createAuthClient } from "@shared/auth/server";
import type { Database } from "@shared/types/supabase";

export const createClient = () => createAuthClient<Database>();
