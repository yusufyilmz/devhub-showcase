import { test } from "../playwright/pilot-pages.mjs";
import { heroViewports, paletteSample } from "../playwright/visual-sign-off.mjs";
import { checkHomepageHero, installLayoutShiftProbe } from "../playwright/visual-sign-off-page.mjs";

test("homepage hero stays readable across widths, locales and a palette sample", async ({
  page,
}, testInfo) => {
  test.setTimeout(240_000);
  await installLayoutShiftProbe(page);
  for (const locale of ["en", "tr", "long"]) {
    for (const viewport of heroViewports) {
      await test.step(`${locale} ${viewport.width}`, async () => {
        await checkHomepageHero(page, { locale, testInfo, viewport });
      });
    }
  }
  for (const palette of paletteSample) {
    for (const viewport of heroViewports.filter(
      (item) => item.width === 360 || item.width === 1280,
    )) {
      await test.step(`${palette.id} ${viewport.width}`, async () => {
        await checkHomepageHero(page, { locale: "en", palette, testInfo, viewport });
      });
    }
  }
});
