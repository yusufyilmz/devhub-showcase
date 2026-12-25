import { demoProps } from "../../__mocks__/portfolio.fixtures";
import type { ThemePreviewBlockProps } from "../preview/types";

export const themeDemoProps = {
  accent: "unmistakably yours.",
  description: "Switch the style and accent. Nothing is saved.",
  eyebrow: "THEMES",
  headingId: "themes-title",
  note: "Sample content.",
  picker: {
    accentLabel: "Accent",
    styles: [
      { description: "Cool and crisp.", id: "studio" },
      { description: "Warm and printed.", id: "paper" },
    ],
    stylesHint: "Pick one to preview it.",
    stylesTitle: "Theme styles",
  },
  preview: { ...demoProps, caption: "Live preview" },
  title: "Make it",
} satisfies ThemePreviewBlockProps;
