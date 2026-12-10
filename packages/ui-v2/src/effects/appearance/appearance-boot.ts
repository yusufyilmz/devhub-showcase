import { appearanceKey, palettes, radii } from "./appearance";

/** Runs in the document head so a saved palette is set before the first paint. */
export const appearanceBootScript = `try {
  const saved = JSON.parse(localStorage.getItem(${JSON.stringify(appearanceKey)}));
  if (saved && ${JSON.stringify(palettes.map(({ id }) => id))}.includes(saved.palette)) {
    document.documentElement.dataset.brand = saved.palette;
  }
  if (saved && ${JSON.stringify(radii.map(({ id }) => id))}.includes(saved.radius)) {
    document.documentElement.dataset.radius = saved.radius;
  }
  if (typeof saved?.mouseCircle === "boolean") {
    document.documentElement.dataset.mouseCircle = saved.mouseCircle ? "on" : "off";
  }
} catch {}`;
