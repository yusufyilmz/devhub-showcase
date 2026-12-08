import { createClient as createAuthClient } from "@shared/auth/client";
import type { Database } from "@shared/types/supabase";

export const createClient = () => createAuthClient<Database>();
