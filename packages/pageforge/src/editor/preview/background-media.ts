import { getPortfolioCopy } from "@internal/types";
import type { PageForgePageDraft } from "@internal/types/page";

export function motionLabels(host: { language?: string }) {
  const language = host.language?.split("-")[0];
  const { pauseBackgroundMotion, playBackgroundMotion } = getPortfolioCopy(
    language === "tr" || language === "es" ? language : "en",
  );
  return { pauseBackgroundMotion, playBackgroundMotion };
}

type Layer = PageForgePageDraft["document"] | PageForgePageDraft["document"]["groups"][number];

export function backgroundMedia(layer: Layer, assetUrl: (id: string) => string, language?: string) {
  const backgroundUrl = layer.backgroundAssetId && assetUrl(layer.backgroundAssetId);
  const backgroundMotion =
    backgroundUrl && layer.backgroundMotion
      ? {
          crop: layer.backgroundCrop,
          labels: motionLabels({ language }),
          overlay: layer.backgroundOverlay ?? ("strong" as const),
          position: layer.backgroundPosition,
          src: `${backgroundUrl}?motion=1`,
        }
      : undefined;
  return { backgroundMotion, backgroundUrl };
}
