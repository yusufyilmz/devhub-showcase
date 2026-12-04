"use server";

import { refresh } from "next/cache";
import { cookies } from "next/headers";

import { requireConfirmedUser } from "@shared/auth";
import { isLocale, localeCookieName } from "@shared/i18n";
import { createServerClient } from "@shared/lib/supabase";

export type LocaleSaveState = { error?: "invalid" | "save" | "signin"; saved?: boolean };

/** Saves the account preference before refreshing the same URL. Public content is unchanged. */
export async function saveAccountLocaleAction(locale: string): Promise<LocaleSaveState> {
  if (!isLocale(locale)) return { error: "invalid" };
  try {
    const client = await createServerClient();
    const user = await requireConfirmedUser(client, () => new Error("Sign in required")).catch(
      () => null,
    );
    if (!user) return { error: "signin" };
    const { error } = await client
      .from("studio_account_preferences")
      .upsert([{ key: "locale", user_id: user.id, value: locale }]);
    if (error) return { error: "save" };
    (await cookies()).set(localeCookieName, locale, {
      maxAge: 60 * 60 * 24 * 365,
      path: "/",
      sameSite: "lax",
      secure: process.env.NODE_ENV === "production",
    });
  } catch {
    return { error: "save" };
  }
  refresh();
  return { saved: true };
}

export async function saveStudioLocaleAction(
  _previous: LocaleSaveState,
  form: FormData,
): Promise<LocaleSaveState> {
  const locale = form.get("locale");
  if (typeof locale !== "string") return { error: "invalid" };
  return saveAccountLocaleAction(locale);
}
