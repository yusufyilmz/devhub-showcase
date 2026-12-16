import type { z } from "zod";

import type { PortfolioProfile } from "./contract";
import type { profileSchema } from "./schema";

export type EditableProfile = z.infer<typeof profileSchema>;

export type PublicationStatusResult =
  | {
      ok: true;
      currentRevision: number;
      published: {
        profile?: PortfolioProfile;
        revision: number;
        updated_at: string;
        username: string;
      } | null;
      publishedCv: PortfolioProfile | null;
    }
  | { ok: false; error: string };

export type PublicationChangeResult =
  | { ok: true; isPublic: boolean; revision: number }
  | { ok: false; error: string };

export type ProfileHistoryListResult =
  | {
      ok: true;
      currentRevision: number;
      retention: { count: number; days: number };
      revisions: { revision: number; created_at: string }[];
    }
  | { ok: false; error: string };

export type ProfileHistoryReadResult =
  | {
      ok: true;
      createdAt: string;
      currentRevision: number;
      profile: PortfolioProfile;
      revision: number;
    }
  | { ok: false; error: string };
