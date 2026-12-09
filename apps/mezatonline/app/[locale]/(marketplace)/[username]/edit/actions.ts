"use server";

import { revalidatePath } from "next/cache";
import { notFound, redirect } from "next/navigation";

import {
  type MemberStoreDesign,
  writeMemberStore,
} from "@shared/mezatonline-lib/repositories/profiles";
import { isMemberUsername, isStoreImageUrl } from "@shared/mezatonline-lib/services/marketplace";

import { isLocale } from "@mezatonline/i18n";

import { readVerifiedSession } from "@/app/auth/session";

function text(form: FormData, key: string) {
  const value = form.get(key);
  return typeof value === "string" ? value.trim() : "";
}

function readDesign(form: FormData): MemberStoreDesign | null {
  const accent = text(form, "accent");
  const appearance = text(form, "appearance");
  const avatarUrl = text(form, "avatarUrl") || null;
  const bio = text(form, "bio") || null;
  const coverUrl = text(form, "coverUrl") || null;
  const gallery = [
    ...new Set(
      text(form, "gallery")
        .split(/\r?\n/)
        .map((url) => url.trim())
        .filter(Boolean),
    ),
  ];
  const layout = text(form, "layout");
  if (
    (accent !== "amber" && accent !== "indigo" && accent !== "teal") ||
    (appearance !== "light" && appearance !== "dark") ||
    (layout !== "classic" && layout !== "grid") ||
    (bio?.length ?? 0) > 500 ||
    gallery.length > 4 ||
    [...gallery, avatarUrl, coverUrl].some((url) => url !== null && !isStoreImageUrl(url))
  )
    return null;
  return { accent, appearance, avatarUrl, bio, coverUrl, gallery, layout };
}

export async function updateMemberStore(form: FormData) {
  const locale = text(form, "locale");
  const username = text(form, "username");
  const operation = text(form, "operation");
  if (!isLocale(locale) || !isMemberUsername(username)) notFound();
  const path = `/${locale}/${username}/edit`;
  const session = await readVerifiedSession();
  if (!session) notFound();
  if (
    operation !== "draft" &&
    operation !== "publish" &&
    operation !== "unpublish" &&
    operation !== "preview"
  ) {
    redirect(`${path}?notice=failed`);
  }
  const presentation = operation === "unpublish" ? null : readDesign(form);
  if (operation !== "unpublish" && !presentation) redirect(`${path}?notice=failed`);
  const { data, error } = await writeMemberStore(
    session.client,
    username,
    operation === "preview" ? "draft" : operation,
    presentation,
  );
  if (error || data !== true) redirect(`${path}?notice=failed`);
  revalidatePath("/[locale]/(marketplace)/[username]", "page");
  if (operation === "preview") redirect(`${path}?preview=1`);
  redirect(`${path}?notice=${operation}`);
}
