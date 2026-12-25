import { getMessages, type Locale } from "@internal/config/i18n";
import { ThemePreviewBlock } from "@mystudio/ui/theme-preview-block";

import { homePortfolioPreview } from "@/lib/platform/home/sections/portfolio-demo";

export function HomeThemeSection({ locale = "en" }: { locale?: Locale }) {
  const { themes } = getMessages(locale).home.homeLanding;
  return (
    <ThemePreviewBlock
      accent={themes.accent}
      description={themes.description}
      eyebrow={themes.eyebrow}
      headingId="themes-title"
      id="themes"
      note={themes.note}
      picker={{
        accentLabel: themes.accentLabel,
        styles: themes.styles,
        stylesHint: themes.stylesHint,
        stylesTitle: themes.stylesTitle,
      }}
      preview={{ ...homePortfolioPreview, caption: themes.previewLabel }}
      title={themes.title}
    />
  );
}
