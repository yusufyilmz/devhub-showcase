// @vitest-environment jsdom
import { readFileSync } from "node:fs";
import { resolve } from "node:path";

import { beforeAll, describe, expect, it } from "vitest";

import { portfolioAccentIds, portfolioThemes } from "../../theme/variables/portfolio-themes";

const roles = ["bg", "border", "muted", "soft", "surface", "text"] as const;
const shapes = ["--portfolio-radius", "--portfolio-display", "--portfolio-heading-weight"];

function computed(attributes: Record<string, string>, name: string) {
  const element = document.createElement("div");
  for (const [key, value] of Object.entries(attributes)) element.setAttribute(key, value);
  document.body.append(element);
  const value = getComputedStyle(element).getPropertyValue(name).trim();
  element.remove();
  return value;
}

function palette(theme: string, mode: string) {
  const read = (role: string) =>
    computed({ "data-portfolio-theme": theme }, `--portfolio-${role}-${mode}`);
  return Object.fromEntries(roles.map((role) => [role, read(role)])) as Record<
    (typeof roles)[number],
    string
  >;
}

function accentValue(accent: string, mode: string) {
  return computed({ "data-preview-accent": accent }, `--portfolio-accent-${mode}`);
}

function luminance(rgb: string) {
  return rgb.split(" ").reduce((sum, channel, index) => {
    const value = Number(channel) / 255;
    const linear = value <= 0.04045 ? value / 12.92 : ((value + 0.055) / 1.055) ** 2.4;
    return sum + linear * ([0.2126, 0.7152, 0.0722][index] ?? 0);
  }, 0);
}
function contrast(a: string, b: string) {
  const values = [luminance(a), luminance(b)];
  return (Math.max(...values) + 0.05) / (Math.min(...values) + 0.05);
}
describe("Portfolio text and filled-control contrast", () => {
  beforeAll(() => {
    const style = document.createElement("style");
    style.textContent = readFileSync(resolve(import.meta.dirname, "color/portfolio.css"), "utf8");
    document.head.append(style);
  });

  it.each(portfolioThemes.map((theme) => theme.id))("%s defines every value", (id) => {
    for (const mode of ["light", "dark"])
      for (const value of Object.values(palette(id, mode))) expect(value).toMatch(/^\d+ \d+ \d+$/);
    for (const name of shapes)
      expect(computed({ "data-portfolio-theme": id }, name), name).not.toBe("");
  });

  for (const theme of portfolioThemes)
    for (const mode of ["light", "dark"] as const) {
      it(`${theme.id} ${mode} keeps text readable on canvas, cards and accent controls`, () => {
        const colors = palette(theme.id, mode);
        expect(contrast(colors.text, colors.bg)).toBeGreaterThanOrEqual(4.5);
        expect(contrast(colors.text, colors.surface)).toBeGreaterThanOrEqual(4.5);
        expect(contrast(colors.muted, colors.surface)).toBeGreaterThanOrEqual(4.5);
        for (const accent of portfolioAccentIds) {
          expect(contrast(colors.bg, accentValue(accent, mode))).toBeGreaterThanOrEqual(4.5);
        }
      });
    }
});
