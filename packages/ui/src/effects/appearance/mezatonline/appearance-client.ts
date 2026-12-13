import { type Appearance, appearanceKey, defaultAppearance, palettes, radii } from "./appearance";

export const appearanceChangeEvent = "mezatonline-appearance-change";

export function applyAppearance({ palette, radius, mouseCircle }: Appearance) {
  const root = document.documentElement;
  root.dataset.brand = palette;
  root.dataset.radius = radius;
  root.dataset.mouseCircle = mouseCircle ? "on" : "off";
}

export function parseAppearance(snapshot: string): Appearance {
  const [palette, radius, mouseFlag] = snapshot.split("/");
  const paletteId = palettes.find(({ id }) => id === palette)?.id ?? defaultAppearance.palette;
  const radiusId = radii.find(({ id }) => id === radius)?.id ?? defaultAppearance.radius;
  const mouseCircle =
    mouseFlag === "on"
      ? true
      : mouseFlag === "off"
        ? false
        : (defaultAppearance.mouseCircle ?? false);
  return { mouseCircle, palette: paletteId, radius: radiusId };
}

export function readAppearanceSnapshot() {
  const { brand, mouseCircle, radius } = document.documentElement.dataset;
  const mouse =
    mouseCircle === "on"
      ? "on"
      : mouseCircle === "off"
        ? "off"
        : defaultAppearance.mouseCircle
          ? "on"
          : "off";
  return `${brand ?? defaultAppearance.palette}/${radius ?? defaultAppearance.radius}/${mouse}`;
}

export function subscribeAppearance(onChange: () => void) {
  function syncFromStorage(event: StorageEvent) {
    if (event.key !== appearanceKey && event.key !== null) return;
    let saved: Partial<Appearance> | null = null;
    try {
      saved = JSON.parse(event.newValue ?? "null");
    } catch {
      /* Use defaults. */
    }
    const palette =
      palettes.find(({ id }) => id === saved?.palette)?.id ?? defaultAppearance.palette;
    const radius = radii.find(({ id }) => id === saved?.radius)?.id ?? defaultAppearance.radius;
    const mouseCircle = saved?.mouseCircle ?? defaultAppearance.mouseCircle ?? false;
    applyAppearance({ mouseCircle, palette, radius });
    onChange();
  }

  window.addEventListener("storage", syncFromStorage);
  window.addEventListener(appearanceChangeEvent, onChange);
  return () => {
    window.removeEventListener("storage", syncFromStorage);
    window.removeEventListener(appearanceChangeEvent, onChange);
  };
}

export function saveAppearance(appearance: Appearance) {
  applyAppearance(appearance);
  try {
    localStorage.setItem(appearanceKey, JSON.stringify(appearance));
  } catch {
    /* The current page still reflects the selection. */
  }
  window.dispatchEvent(new Event(appearanceChangeEvent));
}

export function readStoredAppearance(): Appearance | null {
  try {
    const saved = JSON.parse(
      localStorage.getItem(appearanceKey) ?? "null",
    ) as Partial<Appearance> | null;
    if (!saved?.palette || !saved.radius) return null;
    if (!palettes.some(({ id }) => id === saved.palette)) return null;
    if (!radii.some(({ id }) => id === saved.radius)) return null;
    return {
      mouseCircle: saved.mouseCircle ?? false,
      palette: saved.palette,
      radius: saved.radius,
    };
  } catch {
    return null;
  }
}
