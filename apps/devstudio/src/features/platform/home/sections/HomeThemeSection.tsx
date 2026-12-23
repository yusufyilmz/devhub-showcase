import { getMessages, type Locale } from "@internal/config/i18n";
import { ThemeDemoBlock } from "@mystudio/ui/theme-demo-block";

import { homePortfolioDemo } from "./portfolio-demo";

export function HomeThemeSection({ locale = "en" }: { locale?: Locale }) {
  const { themes } = getMessages(locale).home.homeLanding;
  return (
    <ThemeDemoBlock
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
      preview={{ ...homePortfolioDemo, caption: themes.previewLabel }}
      title={themes.title}
    />
  );
}
