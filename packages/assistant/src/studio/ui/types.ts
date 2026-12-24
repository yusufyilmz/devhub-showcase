import type { PortfolioProfile, ProfileSnapshot } from "@internal/types";

export type ProfileSaveInput = {
  profile: PortfolioProfile;
  revision: number;
  username?: string;
};

export type ProfileActionResult =
  | { ok: true; snapshot: ProfileSnapshot & { publishedSnapshot?: ProfileSnapshot | null } }
  | { ok: false; error: string; status: number };
