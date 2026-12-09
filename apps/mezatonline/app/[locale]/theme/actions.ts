"use server";

import type { UiThemeSettings } from "@shared/mezatonline-lib/repositories/theme-settings";
import {
  sanitizeUiThemeSettings,
  saveAccountThemeSettings,
  saveStoreThemeSettings,
} from "@shared/mezatonline-lib/services/marketplace";

import { readVerifiedSession } from "@/app/auth/session";

export type ThemeSaveResult = { ok: boolean; reason?: "unauthorized" | "invalid" };

export async function saveAccountThemeSettingsAction(
  settings: UiThemeSettings,
): Promise<ThemeSaveResult> {
  const session = await readVerifiedSession();
  if (!session) return { ok: false, reason: "unauthorized" };
  const sanitized = sanitizeUiThemeSettings(settings);
  const { error } = await saveAccountThemeSettings(session.client, session.userId, sanitized);
  if (error) return { ok: false, reason: "invalid" };
  return { ok: true };
}

/** @public Store theme save for the member store editor. */
export async function saveStoreThemeSettingsAction(
  _locale: string,
  storeId: string,
  settings: UiThemeSettings,
): Promise<ThemeSaveResult> {
  const session = await readVerifiedSession();
  if (!session) return { ok: false, reason: "unauthorized" };
  if (!storeId) return { ok: false, reason: "invalid" };
  const sanitized = sanitizeUiThemeSettings(settings);
  const { error } = await saveStoreThemeSettings(
    session.client,
    session.userId,
    storeId,
    sanitized,
  );
  if (error) return { ok: false, reason: "invalid" };
  return { ok: true };
}
