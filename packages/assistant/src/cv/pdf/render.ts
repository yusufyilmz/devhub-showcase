import pdfmake from "pdfmake/build/pdfmake.js";
import fonts from "pdfmake/build/vfs_fonts.js";

import type { PortfolioProfile } from "@internal/types";

import { createCvData } from "./data";
import { createCvDefinition } from "./definition";
import { orderCvContent } from "./section-order";

// The standalone build bundles Fontkit and uses a virtual filesystem, so it
// can render in runtimes that cannot require ES modules or read host font files.
pdfmake.addVirtualFileSystem(fonts);
pdfmake.addFonts({
  Roboto: {
    bold: "Roboto-Medium.ttf",
    bolditalics: "Roboto-MediumItalic.ttf",
    italics: "Roboto-Italic.ttf",
    normal: "Roboto-Regular.ttf",
  },
});
// CVs contain text and links only. Never fetch assets supplied by profile data.
pdfmake.setUrlAccessPolicy(() => false);

export async function renderCv(
  profile: PortfolioProfile,
  template: string,
  render?: Parameters<typeof createCvDefinition>[2],
  order?: string[],
): Promise<Buffer> {
  const definition = createCvDefinition(profile, template, render);
  orderCvContent(definition, createCvData(profile), order);
  return Buffer.from(await pdfmake.createPdf(definition).getBuffer());
}
