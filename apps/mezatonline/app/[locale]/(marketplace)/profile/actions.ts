"use server";

import { revalidatePath } from "next/cache";
import { redirect } from "next/navigation";

import {
  type PrivacyRequestKind,
  privacyRequestKinds,
  submitPrivacyRequest,
} from "@shared/mezatonline-lib/repositories/privacy-requests";
import { type ProfileDetails, saveProfile } from "@shared/mezatonline-lib/repositories/profiles";
import { lotSlug } from "@shared/mezatonline-lib/services/auction";
import { isMemberUsername } from "@shared/mezatonline-lib/services/marketplace";

import { defaultLocale, getMessages, isLocale, type Locale } from "@mezatonline/i18n";

import { readVerifiedSession } from "@/app/auth/session";

export type ProfileSaveState = {
  message: string;
  status: "idle" | "error" | "saved";
  values?: ProfileDetails;
};

function textField(form: FormData, name: string) {
  const value = form.get(name);
  return typeof value === "string" ? value.trim() || null : null;
}

function validAvatar(value: string | null) {
  if (!value) return true;
  if (value.length > 500 || !/^https:\/\/\S+$/.test(value)) return false;
  try {
    const url = new URL(value);
    return !!url.hostname && !url.username && !url.password;
  } catch {
    return false;
  }
}

export async function updateProfile(
  _state: ProfileSaveState,
  form: FormData,
): Promise<ProfileSaveState> {
  const requestedLocale = form.get("locale");
  const locale =
    typeof requestedLocale === "string" && isLocale(requestedLocale)
      ? requestedLocale
      : defaultLocale;
  const messages = getMessages(locale);
  const session = await readVerifiedSession();
  if (!session) return { message: messages.auth.noSession, status: "error" };

  const avatar = textField(form, "avatar");
  const bio = textField(form, "bio");
  const city = textField(form, "city");
  const username = textField(form, "username")?.toLowerCase() ?? null;
  const values = {
    avatar_url: avatar,
    bio,
    city,
    show_followed_collections: form.get("showFollowedCollections") === "on",
    show_purchases: form.get("showPurchases") === "on",
    username,
  };
  if (
    (username && !isMemberUsername(username)) ||
    (bio?.length ?? 0) > 500 ||
    (city?.length ?? 0) > 80 ||
    !validAvatar(avatar)
  ) {
    return { message: messages.profile.invalid, status: "error", values };
  }

  const { error } = await saveProfile(session.client, session.userId, values);
  if (error) {
    return {
      message: error.code === "23505" ? messages.profile.usernameTaken : messages.profile.saveError,
      status: "error",
      values,
    };
  }
  revalidatePath(`/${locale}/profile`);
  return { message: messages.profile.saved, status: "saved", values };
}

function isPrivacyKind(value: unknown): value is PrivacyRequestKind {
  return typeof value === "string" && privacyRequestKinds.includes(value as PrivacyRequestKind);
}

export async function submitPrivacyRequestAction(locale: Locale, form: FormData) {
  if (!isLocale(locale)) redirect("/en/sign-in");
  const session = await readVerifiedSession();
  const lot = lotSlug(form.get("lot"));
  if (!session) redirect(`/${locale}/sign-in?lot=${lot}`);
  const kind = form.get("kind");
  const note = form.get("note");
  const path = `/${locale}/profile?lot=${lot}`;
  if (!isPrivacyKind(kind) || typeof note !== "string") redirect(`${path}&privacy=failed`);
  const { data, error } = await submitPrivacyRequest(session.client, { kind, note });
  redirect(`${path}&privacy=${!error && data ? "saved" : "failed"}`);
}
