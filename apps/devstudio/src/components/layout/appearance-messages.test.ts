import { describe, expect, it } from "vitest";

import { getMessages } from "@internal/config/i18n";
import { defaultAppearanceLabels } from "@mystudio/ui/appearance";
import { appearanceOptions, effectGroups } from "@mystudio/ui/theme/appearance";

const { names: english, locale: _locale, ...copy } = getMessages("en").appearance;
const turkish: Record<string, string> = getMessages("tr").appearance.names;

/** Numbers, CSS values and Tailwind sizes read the same in every language. */
const untranslated = /^(\d|-\d|cubic-bezier|currentColor$|linear$|transparent$|xs$|sm$|lg$|xl$)/;

describe("appearance messages", () => {
  it("keeps the English catalog equal to the panel's own English", () => {
    expect(copy).toEqual(defaultAppearanceLabels);
    expect(Object.keys(english).length).toBeGreaterThan(0);
  });

  it("names every setting, option and effect group in Turkish", () => {
    const ids = Object.entries(appearanceOptions)
      .filter(([key]) => key !== "accent" && key !== "mode")
      .flatMap(([key, options]) => [
        key,
        ...(key.startsWith("effect-") && key !== "effect-intensity" ? [] : options),
      ]);
    const missing = [...ids, ...effectGroups.map(([group]) => group)].filter(
      (id) => !untranslated.test(id) && !turkish[id],
    );

    expect(missing).toEqual([]);
  });
});
