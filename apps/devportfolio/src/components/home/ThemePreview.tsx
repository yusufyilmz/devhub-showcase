import { getMessages, type Locale } from "@internal/config/i18n";
import { PreviewThemeProvider } from "@mystudio/ui/preview-theme";
import { ThemePreviewBlock } from "@mystudio/ui/theme-preview-block";

import { homeCopy } from "@/config/home/copy";

/** Tries styles on a sample only. The visitor's theme and portfolio stay as they are. */
export function ThemePreview({ locale }: { locale: Locale }) {
  const { themes } = getMessages(locale).home.homeLanding;
  const { demo } = homeCopy[locale];
  return (
    <PreviewThemeProvider>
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
        preview={{ ...demo, caption: themes.previewLabel }}
        title={themes.title}
      />
    </PreviewThemeProvider>
  );
}
