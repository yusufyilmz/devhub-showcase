import { readdir, readFile } from "node:fs/promises";
import { join } from "node:path";

import { describe, expect, it } from "vitest";

const paletteFile = new URL("../app/styles/tokens/palettes.css", import.meta.url);
const uiRoot = new URL("../app/", import.meta.url);
const roles = ["--background", "--foreground", "--primary", "--surface"];

function pair(value) {
  const matched = value.match(/light-dark\(\s*(#[0-9a-fA-F]{3,8})\s*,\s*(#[0-9a-fA-F]{3,8})\s*\)/);
  if (matched) return { dark: matched[2], light: matched[1] };
  const hex = value.match(/#[0-9a-fA-F]{3,8}/)?.[0];
  return hex ? { dark: hex, light: hex } : null;
}

async function files(directory) {
  const entries = await readdir(directory, { withFileTypes: true });
  const nested = await Promise.all(
    entries.map((entry) => {
      const path = join(directory, entry.name);
      if (entry.isDirectory()) return files(path);
      return entry.name.endsWith(".tsx") ? [path] : [];
    }),
  );
  return nested.flat();
}

describe("theme surface matrix", () => {
  it("keeps a light and dark surface pair for every palette", async () => {
    const css = await readFile(paletteFile, "utf8");
    const matrix = Object.fromEntries(
      [...css.matchAll(/\[data-brand="([\w-]+)"\][^{]*\{([^}]+)\}/g)].map((match) => {
        const declarations = Object.fromEntries(
          [...match[2].matchAll(/(--[\w-]+):\s*([^;]+);/g)].map((declaration) => [
            declaration[1],
            pair(declaration[2]),
          ]),
        );
        return [match[1], Object.fromEntries(roles.map((role) => [role, declarations[role]]))];
      }),
    );

    expect(matrix).toMatchInlineSnapshot(`
      {
        "aurora": {
          "--background": {
            "dark": "#17192d",
            "light": "#f6f7ff",
          },
          "--foreground": {
            "dark": "#f4f5ff",
            "light": "#171e46",
          },
          "--primary": {
            "dark": "#99adff",
            "light": "#3e55ee",
          },
          "--surface": {
            "dark": "#212540",
            "light": "#ffffff",
          },
        },
        "burgundy": {
          "--background": {
            "dark": "#231318",
            "light": "#fcf6f5",
          },
          "--foreground": {
            "dark": "#fff4f4",
            "light": "#351c25",
          },
          "--primary": {
            "dark": "#f09ab4",
            "light": "#994060",
          },
          "--surface": {
            "dark": "#301c24",
            "light": "#fffdfb",
          },
        },
        "copper": {
          "--background": {
            "dark": "#241712",
            "light": "#fbf5ef",
          },
          "--foreground": {
            "dark": "#fff6ec",
            "light": "#37231a",
          },
          "--primary": {
            "dark": "#ec9f74",
            "light": "#a04c29",
          },
          "--surface": {
            "dark": "#30211a",
            "light": "#fffdf8",
          },
        },
        "cyan": {
          "--background": {
            "dark": "#050911",
            "light": "#effcfd",
          },
          "--foreground": {
            "dark": "#effcfd",
            "light": "#050911",
          },
          "--primary": {
            "dark": "#045b9c",
            "light": "#049ee2",
          },
          "--surface": {
            "dark": "#0a1525",
            "light": "#d4fbfc",
          },
        },
        "emerald": {
          "--background": {
            "dark": "#0d1b16",
            "light": "#f7f8f2",
          },
          "--foreground": {
            "dark": "#f2f8ed",
            "light": "#142c25",
          },
          "--primary": {
            "dark": "#80c9a3",
            "light": "#186e55",
          },
          "--surface": {
            "dark": "#15251f",
            "light": "#fffefa",
          },
        },
        "graphite": {
          "--background": {
            "dark": "#15181d",
            "light": "#f3f5f6",
          },
          "--foreground": {
            "dark": "#f2f5f9",
            "light": "#202831",
          },
          "--primary": {
            "dark": "#a5b9cd",
            "light": "#465666",
          },
          "--surface": {
            "dark": "#20252c",
            "light": "#ffffff",
          },
        },
        "indigo": {
          "--background": {
            "dark": "#151023",
            "light": "#faf8f5",
          },
          "--foreground": {
            "dark": "#f7f2ff",
            "light": "#191333",
          },
          "--primary": {
            "dark": "#b09af7",
            "light": "#6336dd",
          },
          "--surface": {
            "dark": "#1e182e",
            "light": "#fffdfa",
          },
        },
        "studio": {
          "--background": {
            "dark": "#050911",
            "light": "#effcfd",
          },
          "--foreground": {
            "dark": "#effcfd",
            "light": "#050911",
          },
          "--primary": {
            "dark": "#17c0fd",
            "light": "#049ee2",
          },
          "--surface": {
            "dark": "#0a1525",
            "light": "#d4fbfc",
          },
        },
      }
    `);
    for (const colors of Object.values(matrix)) {
      expect(colors["--background"].light).not.toBe(colors["--background"].dark);
      expect(colors["--foreground"].light).not.toBe(colors["--foreground"].dark);
      expect(colors["--primary"].light).not.toBe(colors["--primary"].dark);
    }
  });

  it("keeps marketplace screens off fixed black, white, and hex fills", async () => {
    const sources = await files(uiRoot.pathname);
    const offenders = [];
    for (const path of sources) {
      if (path.endsWith("google-sign-in-icon.tsx")) continue;
      const source = await readFile(path, "utf8");
      if (/from-black|text-white|bg-white|bg-\[#/.test(source)) offenders.push(path);
    }
    expect(offenders).toEqual([]);
  });
});
