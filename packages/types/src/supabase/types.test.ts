import { describe, expectTypeOf, it } from "vitest";

import type { Database } from "./types";

type Tables = Database["public"]["Tables"];

// The typecheck enforces these after each pnpm supabase:typegen run.
describe("custom database types", () => {
  it("keeps the values that check constraints allow", () => {
    expectTypeOf<Tables["portfolio_publications"]["Row"]["visibility"]>().toEqualTypeOf<
      "public" | "unlisted" | "password"
    >();
    expectTypeOf<Tables["companion_features"]["Row"]["app"]>().toEqualTypeOf<
      "studio" | "fitness"
    >();
  });

  it("keeps ownership and computed columns out of updates", () => {
    type ProfileUpdate = Tables["portfolio_profiles"]["Update"];
    expectTypeOf<Extract<"id" | "managed_by" | "owner_id", keyof ProfileUpdate>>().toBeNever();
    expectTypeOf<Extract<"username", keyof ProfileUpdate>>().toEqualTypeOf<"username">();
    type Publication = Tables["portfolio_publications"];
    expectTypeOf<Extract<"visibility", keyof Publication["Insert"]>>().toBeNever();
    expectTypeOf<Extract<"visibility", keyof Publication["Update"]>>().toBeNever();
    expectTypeOf<Tables["companion_feature_progress"]["Update"]>().toBeNever();
  });

  it("keeps tables and function arguments that generation cannot describe", () => {
    expectTypeOf<Tables["project_skills"]["Row"]["skill_id"]>().toEqualTypeOf<string>();
    type Functions = Database["public"]["Functions"];
    expectTypeOf<Functions["accept_linkedin_alert"]["Args"]["match_score"]>().toEqualTypeOf<
      number | null
    >();
  });
});
