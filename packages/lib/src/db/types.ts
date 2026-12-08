import type { SupabaseClient } from "@supabase/supabase-js";

import type { Database } from "@shared/types/supabase";

export type SupabaseDbClient = SupabaseClient<Database>;
