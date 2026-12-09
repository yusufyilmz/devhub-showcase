import {
  type AccountPreferences,
  readAccountPreferences,
  saveAccountPreferences,
} from "../../repositories/account-preferences";
import {
  listOwnedStores,
  type StorePresentation,
  updateStorePresentation,
} from "../../repositories/auction-stores";
import type { UiPaletteId, UiThemeSettings } from "../../repositories/theme-settings";
import { defaultAccountPreferences } from "./defaults";
import { sanitizeUiThemeSettings } from "./theme-settings";
import type { MarketplaceClient } from "./types";

function paletteColumn(palette?: string): AccountPreferences["palette"] {
  if (!palette || palette === "default") return "default";
  if (palette === "teal") return "teal";
  return palette as AccountPreferences["palette"];
}

function appearanceColumn(
  activeMode: UiThemeSettings["activeMode"],
  fallback: AccountPreferences["appearance"],
): AccountPreferences["appearance"] {
  if (activeMode === "dark" || activeMode === "light" || activeMode === "system") {
    return activeMode;
  }
  return fallback;
}

export async function loadAccountThemeSettings(client: MarketplaceClient, accountId: string) {
  const { data, error } = await readAccountPreferences(client, accountId);
  if (error) return { data: null, error };
  if (!data) return { data: null, error: null };
  const theme = sanitizeUiThemeSettings(data.theme_settings);
  const legacyPalette =
    data.palette === "default" || data.palette === "teal"
      ? undefined
      : (data.palette as UiPaletteId);
  return {
    data: {
      activeMode: theme.activeMode ?? data.appearance,
      appearance: {
        mouseCircle: theme.appearance?.mouseCircle,
        palette: theme.appearance?.palette ?? legacyPalette,
        radius: theme.appearance?.radius,
      },
      preferences: theme.preferences,
    } satisfies UiThemeSettings,
    error: null,
  };
}

export async function saveAccountThemeSettings(
  client: MarketplaceClient,
  accountId: string,
  settings: UiThemeSettings,
) {
  const theme_settings = sanitizeUiThemeSettings(settings);
  const existing = await readAccountPreferences(client, accountId);
  const base = existing.data ?? defaultAccountPreferences;
  const preferences: AccountPreferences = {
    appearance: appearanceColumn(theme_settings.activeMode, base.appearance),
    locale: base.locale,
    palette: paletteColumn(theme_settings.appearance?.palette ?? base.palette),
    profile_visibility: base.profile_visibility,
    theme_settings,
  };
  return saveAccountPreferences(client, accountId, preferences);
}

export async function saveStoreThemeSettings(
  client: MarketplaceClient,
  sellerId: string,
  storeId: string,
  settings: UiThemeSettings,
) {
  const owned = await listOwnedStores(client, sellerId);
  if (owned.error) return owned;
  const store = owned.data?.find((entry) => entry.id === storeId);
  if (!store) return { data: null, error: new Error("Store not found") };

  const presentation: StorePresentation = {
    ...store.draft_presentation,
    theme: sanitizeUiThemeSettings(settings),
  };
  return updateStorePresentation(client, sellerId, storeId, presentation);
}
