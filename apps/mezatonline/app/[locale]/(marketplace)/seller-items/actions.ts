"use server";

import { revalidatePath } from "next/cache";
import { redirect } from "next/navigation";

import {
  type CatalogItemFields,
  createCatalogItem,
  readCatalogItem,
  removeCatalogImage,
  reorderCatalogItemImage,
  setCatalogItemVisibility,
  submitCatalogItem,
  updateCatalogItem,
} from "@shared/mezatonline-lib/repositories/catalog-items";
import { lotSlug } from "@shared/mezatonline-lib/services/auction";
import {
  isCatalogImageName,
  isCatalogItemId,
} from "@shared/mezatonline-lib/services/catalog-draft";
import { getListingSubcategory } from "@shared/mezatonline-lib/services/listing-policy";

import { defaultLocale, getMessages, isLocale } from "@mezatonline/i18n";

import { readVerifiedSession } from "@/app/auth/session";

export type ItemSaveState = { error: string; fields?: CatalogItemFields };

function textField(form: FormData, key: string) {
  const value = form.get(key);
  return typeof value === "string" ? value.trim() : "";
}

export async function saveItem(_state: ItemSaveState, form: FormData): Promise<ItemSaveState> {
  const requestedLocale = textField(form, "locale");
  const locale = isLocale(requestedLocale) ? requestedLocale : defaultLocale;
  const labels = getMessages(locale).sellerItems;
  const session = await readVerifiedSession();
  if (!session) return { error: labels.signInRequired };

  const fields = {
    description: textField(form, "description"),
    subcategory: textField(form, "subcategory"),
    title: textField(form, "title"),
  };
  if (
    !fields.title ||
    fields.title.length > 120 ||
    fields.description.length > 3000 ||
    getListingSubcategory(fields.subcategory)?.category !== textField(form, "category")
  ) {
    return { error: labels.invalid, fields };
  }

  const itemId = form.get("itemId");
  if (!isCatalogItemId(itemId)) return { error: labels.saveFailed, fields };
  const { client, userId } = session;
  const editing = form.get("editing") === "true";
  const result = editing
    ? await updateCatalogItem(client, userId, itemId, fields)
    : await createCatalogItem(client, userId, itemId, fields);
  if (!result.data) {
    const existing =
      !editing &&
      result.error?.code === "23505" &&
      (await readCatalogItem(client, userId, itemId)).data;
    if (!existing) return { error: labels.saveFailed, fields };
  }

  const path = `/${locale}/account/items`;
  revalidatePath(path);
  redirect(`${path}?lot=${lotSlug(form.get("lot"))}&item=${itemId}&saved=1`);
}

export async function removeItemImage(form: FormData) {
  const requestedLocale = textField(form, "locale");
  const locale = isLocale(requestedLocale) ? requestedLocale : defaultLocale;
  const path = `/${locale}/account/items`;
  const itemId = form.get("itemId");
  const name = form.get("imageName");
  const session = await readVerifiedSession();
  if (!session || !isCatalogItemId(itemId) || !isCatalogImageName(name)) redirect(path);
  const { error } = await removeCatalogImage(session.client, `${session.userId}/${itemId}/${name}`);
  revalidatePath(path);
  redirect(`${path}?lot=${lotSlug(form.get("lot"))}&item=${itemId}${error ? "&imageError=1" : ""}`);
}

export async function submitItemForReview(form: FormData) {
  const requestedLocale = textField(form, "locale");
  const locale = isLocale(requestedLocale) ? requestedLocale : defaultLocale;
  const path = `/${locale}/account/items`;
  const itemId = form.get("itemId");
  const session = await readVerifiedSession();
  if (!session || !isCatalogItemId(itemId)) redirect(path);

  const { data, error } = await submitCatalogItem(session.client, itemId);
  revalidatePath(path);
  revalidatePath(`/${locale}/admin/item-review`);
  const result = !error && data === true ? "submitted" : "failed";
  redirect(`${path}?lot=${lotSlug(form.get("lot"))}&item=${itemId}&review=${result}`);
}

export async function changeItemVisibility(form: FormData) {
  const requestedLocale = textField(form, "locale");
  const locale = isLocale(requestedLocale) ? requestedLocale : defaultLocale;
  const path = `/${locale}/account/items`;
  const session = await readVerifiedSession();
  const itemId = form.get("itemId");
  const next = form.get("visibility");
  if (!session || !isCatalogItemId(itemId)) redirect(path);
  if (next !== "public" && next !== "private" && next !== "archived") redirect(path);
  const { data, error } = await setCatalogItemVisibility(session.client, itemId, next);
  revalidatePath("/[locale]/(marketplace)/[username]", "page");
  revalidatePath("/[locale]/(marketplace)/[username]/items/[item]", "page");
  redirect(
    `${path}?lot=${lotSlug(form.get("lot"))}&item=${itemId}&visibility=${!error && data === true ? "saved" : "failed"}`,
  );
}

async function moveCoverImage(
  client: Parameters<typeof readCatalogItem>[0],
  userId: string,
  itemId: string,
  name: string,
) {
  for (let step = 0; step < 24; step += 1) {
    const current = await readCatalogItem(client, userId, itemId);
    const order = current.data?.image_order ?? [];
    if (order[0] === name) return true;
    const moved = await reorderCatalogItemImage(client, itemId, name, -1);
    if (moved.error || moved.data !== true) return false;
    const after = await readCatalogItem(client, userId, itemId);
    const next = after.data?.image_order ?? [];
    if (next[0] === name || next.join("\0") === order.join("\0")) return true;
  }
  return false;
}

export async function moveItemImage(direction: "cover" | "earlier" | "later", form: FormData) {
  const requestedLocale = textField(form, "locale");
  const locale = isLocale(requestedLocale) ? requestedLocale : defaultLocale;
  const path = `/${locale}/account/items`;
  const itemId = form.get("itemId");
  const name = form.get("imageName");
  const session = await readVerifiedSession();
  if (!session || !isCatalogItemId(itemId) || !isCatalogImageName(name)) redirect(path);
  if (direction !== "cover" && direction !== "earlier" && direction !== "later") redirect(path);
  const succeeded =
    direction === "cover"
      ? await moveCoverImage(session.client, session.userId, itemId, name)
      : await reorderCatalogItemImage(
          session.client,
          itemId,
          name,
          direction === "earlier" ? -1 : 1,
        ).then(({ data, error }) => !error && data === true);
  revalidatePath("/[locale]/(marketplace)/[username]/items/[item]", "page");
  redirect(
    `${path}?lot=${lotSlug(form.get("lot"))}&item=${itemId}${succeeded ? "" : "&imageError=1"}`,
  );
}
