import type { SupabaseClient } from "@supabase/supabase-js";

import type { Database } from "@internal/types/supabase";

export type SupabaseDbClient = SupabaseClient<Database>;
