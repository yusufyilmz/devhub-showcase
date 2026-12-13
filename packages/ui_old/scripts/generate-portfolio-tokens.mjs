import { readFileSync, writeFileSync } from "node:fs";

import { getThemePalette, portfolioAccents } from "@shared/types/portfolio/themes";

const file = new URL(import.meta.resolve("@shared/theme/portfolio.css"));
const roles = {
  bg: "background",
  border: "border",
  muted: "muted-foreground",
  shadow: "shadow",
  soft: "secondary",
  surface: "card",
  text: "foreground",
};

const lines = [
  "/* Generated from @shared/types/portfolio/themes. Run pnpm --filter @shared/ui_old generate:portfolio-tokens. */",
  ":root {",
];
for (const mode of ["light", "dark"]) {
  const palette = getThemePalette("studio", mode);
  // Platform Light shares the default portfolio surfaces. Platform Dark has its own palette.
  const prefix = mode === "light" ? "platform-light" : "portfolio-dark";
  for (const [part, role] of Object.entries(roles)) {
    lines.push(`  --clr-${prefix}-${role}-rgb: ${palette[part]};`);
  }
  lines.push(`  --clr-${prefix}-primary-rgb: ${portfolioAccents.cyan[mode]};`);
}
lines.push("}");
for (const [name, { light, dark }] of Object.entries(portfolioAccents)) {
  const lightValue = name === "cyan" ? "var(--clr-platform-light-primary-rgb)" : light;
  const darkValue = name === "cyan" ? "var(--clr-portfolio-dark-primary-rgb)" : dark;
  lines.push(
    "",
    `:root[data-accent="${name}"],`,
    `[data-preview-palette="${name}"] {`,
    `  --portfolio-accent-choice-light: ${lightValue};`,
    `  --portfolio-accent-choice-dark: ${darkValue};`,
    "}",
  );
}
const css = `${lines.join("\n")}\n`;
if (process.argv.includes("--check")) {
  if (readFileSync(file, "utf8") !== css) {
    throw new Error(
      "Portfolio tokens are stale. Run pnpm --filter @shared/ui_old generate:portfolio-tokens.",
    );
  }
} else {
  writeFileSync(file, css);
}
