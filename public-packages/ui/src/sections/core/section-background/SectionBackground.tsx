import { Background, type BackgroundProps } from "../../../layout/background";

const presets = {
  aurora: { effect: "aurora", surface: "default" },
  editorial: { surface: "default" },
  grid: { grid: "regular", surface: "default" },
  mesh: { effect: "mesh", surface: "card" },
  spotlight: { effect: "spotlight", surface: "default" },
  transparent: { surface: "transparent" },
} as const satisfies Record<string, BackgroundProps>;
export type SectionBackgroundProps = BackgroundProps & { preset?: keyof typeof presets };

/**
 * Background for a page section. Unlike Background, it starts transparent with no layers,
 * so a section adds decoration only when it asks for it.
 */
export function SectionBackground({ preset = "transparent", ...props }: SectionBackgroundProps) {
  return <Background {...presets[preset]} {...props} />;
}
