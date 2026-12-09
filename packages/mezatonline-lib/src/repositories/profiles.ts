import type { SupabaseClient } from "@supabase/supabase-js";

export type ProfileDetails = {
  avatar_url: string | null;
  bio: string | null;
  city: string | null;
  show_followed_collections: boolean;
  show_purchases: boolean;
  username: string | null;
};

export function readProfile(client: SupabaseClient, userId: string) {
  return client
    .from("profiles")
    .select("avatar_url,bio,city,show_followed_collections,show_purchases,username")
    .eq("user_id", userId)
    .maybeSingle<ProfileDetails>();
}

export function saveProfile(client: SupabaseClient, userId: string, profile: ProfileDetails) {
  return client.from("profiles").upsert({ ...profile, user_id: userId });
}

export type MemberStorePresentation = {
  accent: "indigo" | "teal" | "amber";
  layout: "classic" | "grid";
};

export type MemberStoreDesign = MemberStorePresentation & {
  appearance: "light" | "dark";
  avatarUrl: string | null;
  bio: string | null;
  coverUrl: string | null;
  gallery: string[];
};

export type PublicMemberStore = MemberStoreDesign & {
  items: {
    auctionSlug: string | null;
    category: string;
    description: string;
    id: string;
    title: string;
  }[];
  username: string;
};

export type PersonalStoreRecord = MemberStorePresentation & {
  draft_presentation: MemberStoreDesign | null;
  is_public: boolean;
  published_presentation: MemberStoreDesign | null;
};

export function readPersonalStore(client: SupabaseClient, userId: string) {
  return client
    .from("personal_stores")
    .select("accent,layout,is_public,draft_presentation,published_presentation")
    .eq("user_id", userId)
    .maybeSingle<PersonalStoreRecord>();
}

export async function readPublicMemberStore(client: SupabaseClient, username: string) {
  const { data, error } = await client.rpc("read_public_member_store", {
    target_username: username,
  });
  return { data: (data as PublicMemberStore | null) ?? null, error };
}

export async function resolveMemberStoreAlias(client: SupabaseClient, slug: string) {
  const { data, error } = await client.rpc("resolve_member_store_alias", { target_slug: slug });
  return { data: typeof data === "string" ? data : null, error };
}

export type MemberStoreOperation = "draft" | "publish" | "unpublish";

export function writeMemberStore(
  client: SupabaseClient,
  username: string,
  operation: MemberStoreOperation,
  presentation: MemberStoreDesign | null,
) {
  return client.rpc("write_member_store", { operation, presentation, target_username: username });
}
