import { requireMainProfileWorkspace } from "@internal/lib/services/profile";
import type { PortfolioWorkspace, ProfileSnapshot } from "@internal/types";
import type { SupabaseDbClient } from "@internal/types/supabase";

export async function mockProfileWorkspace(
  readProfile: () => Promise<unknown>,
  operations: { from?: (table: string) => unknown; rpc?: (...args: never[]) => unknown },
): Promise<PortfolioWorkspace> {
  const filters = {
    eq: () => filters,
    maybeSingle: async () => ({ data: { id: "main" }, error: null }),
  };
  const client = {
    auth: {
      getUser: async () => ({
        data: { user: { email_confirmed_at: "today", id: "fixture-owner" } },
        error: null,
      }),
    },
    from: (table: string) =>
      table === "portfolio_profiles" ? { select: () => filters } : operations.from?.(table),
    rpc: operations.rpc,
  } as unknown as SupabaseDbClient;
  return Object.assign(await requireMainProfileWorkspace(client), {
    readProfile: readProfile as () => Promise<ProfileSnapshot | null>,
  });
}
