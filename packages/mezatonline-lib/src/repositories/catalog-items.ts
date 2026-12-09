import type { SupabaseClient } from "@supabase/supabase-js";

export type CatalogItemFields = { description: string; subcategory: string; title: string };
export type CatalogStatus =
  | "draft"
  | "pending_review"
  | "changes_requested"
  | "approved"
  | "rejected";
export type CatalogDecision = Exclude<CatalogStatus, "draft" | "pending_review">;
export type CatalogInventoryVisibility = "private" | "public" | "archived";
export type CatalogItem = CatalogItemFields & {
  id: string;
  image_order: string[];
  inventory_visibility: CatalogInventoryVisibility | null;
  status: CatalogStatus;
};
type CatalogReview = { id: number; note: string; status: CatalogStatus };
export type QueuedItem = CatalogItem & {
  review_history: (CatalogReview & { created_at: string })[];
  review_revision: number;
  seller_id: string;
};

export function listCatalogItems(client: SupabaseClient, sellerId: string) {
  return client
    .from("catalog_items")
    .select("id,title,subcategory:category,description,status,inventory_visibility,image_order")
    .eq("seller_id", sellerId)
    .order("created_at", { ascending: false })
    .overrideTypes<CatalogItem[]>();
}

export function readCatalogItem(client: SupabaseClient, sellerId: string, itemId: string) {
  return client
    .from("catalog_items")
    .select("id,title,subcategory:category,description,status,inventory_visibility,image_order")
    .eq("seller_id", sellerId)
    .eq("id", itemId)
    .maybeSingle<CatalogItem>();
}

export function createCatalogItem(
  client: SupabaseClient,
  sellerId: string,
  itemId: string,
  { subcategory, ...fields }: CatalogItemFields,
) {
  return client
    .from("catalog_items")
    .insert({ ...fields, category: subcategory, id: itemId, seller_id: sellerId })
    .select("id")
    .single();
}

export function updateCatalogItem(
  client: SupabaseClient,
  sellerId: string,
  itemId: string,
  { subcategory, ...fields }: CatalogItemFields,
) {
  return client
    .from("catalog_items")
    .update({ ...fields, category: subcategory })
    .eq("seller_id", sellerId)
    .eq("id", itemId)
    .select("id")
    .maybeSingle();
}

function images(client: SupabaseClient) {
  return client.storage.from("catalog-draft-images");
}

export async function listCatalogImages(
  client: SupabaseClient,
  folder: string,
  order: string[] = [],
) {
  const storage = images(client);
  const { data, error } = await storage.list(folder, {
    sortBy: { column: "created_at", order: "asc" },
  });
  if (error || !data.length) return { data: [], error };
  const positions = new Map(order.map((name, index) => [name, index]));
  data.sort(
    (left, right) =>
      (positions.get(left.name) ?? order.length) - (positions.get(right.name) ?? order.length),
  );
  return storage.createSignedUrls(
    data.map(({ name }) => `${folder}/${name}`),
    600,
  );
}

export async function uploadCatalogImage(
  client: SupabaseClient,
  path: string,
  bytes: ArrayBuffer,
  contentType: string,
) {
  const storage = images(client);
  const { error } = await storage.upload(path, bytes, { contentType });
  if (!error) return true;
  const existing = await storage.exists(path);
  if (!existing.error && existing.data) return true;
  console.warn("Catalog photo upload failed", error.name);
  return false;
}

export function removeCatalogImage(client: SupabaseClient, path: string) {
  return images(client).remove([path]);
}

export function listCatalogReviewQueue(client: SupabaseClient, reviewerId: string) {
  return client
    .from("catalog_items")
    .select(
      "id,title,subcategory:category,description,status,seller_id,review_revision,review_history:catalog_item_reviews(id,status,note,created_at)",
    )
    .eq("status", "pending_review")
    .neq("seller_id", reviewerId)
    .order("created_at")
    .order("id")
    .order("id", { ascending: false, referencedTable: "review_history" })
    .overrideTypes<QueuedItem[]>();
}

export function listCatalogReviews(client: SupabaseClient, itemId: string) {
  return client
    .from("catalog_item_reviews")
    .select("id,status,note")
    .eq("item_id", itemId)
    .order("id", { ascending: false })
    .overrideTypes<CatalogReview[]>();
}

export function submitCatalogItem(client: SupabaseClient, itemId: string) {
  return client.rpc("transition_catalog_item", {
    item_id: itemId,
    next_status: "pending_review",
  });
}

export function reviewCatalogItem(
  client: SupabaseClient,
  itemId: string,
  decision: CatalogDecision,
  note: string,
  revision: number,
) {
  return client.rpc("transition_catalog_item", {
    expected_revision: revision,
    item_id: itemId,
    next_status: decision,
    review_note: note,
  });
}

export function setCatalogItemVisibility(
  client: SupabaseClient,
  itemId: string,
  visibility: CatalogInventoryVisibility,
) {
  return client.rpc("set_catalog_item_visibility", {
    next_visibility: visibility,
    target_item: itemId,
  });
}

export function reorderCatalogItemImage(
  client: SupabaseClient,
  itemId: string,
  name: string,
  moveBy: number,
) {
  return client.rpc("reorder_catalog_item_image", {
    image_name: name,
    move_by: moveBy,
    target_item: itemId,
  });
}

export type PublicMemberItem = {
  auctionSlug: string | null;
  category: string;
  description: string;
  id: string;
  imageOrder: string[];
  photoFolder: string;
  title: string;
};

export async function readPublicMemberItem(
  client: SupabaseClient,
  username: string,
  itemId: string,
) {
  const { data, error } = await client.rpc("read_public_member_item", {
    target_item: itemId,
    target_username: username,
  });
  return { data: (data as PublicMemberItem | null) ?? null, error };
}
