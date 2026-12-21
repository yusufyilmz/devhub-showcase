import { createShareImage } from "@mydevstudio/ui/seo";

import { platformSeo } from "@/features/site/services/get-site";

export function GET() {
  return createShareImage({
    accent: "#22d3ee",
    brand: platformSeo.name,
    initials: "M",
    subtitle: platformSeo.shareSubtitle,
    title: platformSeo.shareTitle,
    url: new URL(platformSeo.url).host,
  });
}
