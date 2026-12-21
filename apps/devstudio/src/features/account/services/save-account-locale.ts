"use server";

import { refresh } from "next/cache";
import { cookies } from "next/headers";

import { isLocale, localeCookieName } from "@internal/config/i18n";
import { writeAccountPreferences } from "@internal/lib/services/account-preferences";

import { appConfig } from "../../../config";

export type LocaleSaveState = { error?: "invalid" | "save" | "signin"; saved?: boolean };

/** Saves the account preference before refreshing the same URL. Public content is unchanged. */
export async function saveAccountLocaleAction(locale: string): Promise<LocaleSaveState> {
  if (!isLocale(locale)) return { error: "invalid" };
  try {
    const result = await writeAccountPreferences([["locale", locale]]);
    if (result !== "saved") return { error: result };
    (await cookies()).set(localeCookieName, locale, {
      maxAge: appConfig.cookies.accountLocaleMaxAge,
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
