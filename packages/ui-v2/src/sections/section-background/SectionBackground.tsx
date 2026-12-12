import { Background, type BackgroundProps } from "../../layout/background";

export type SectionBackgroundProps = BackgroundProps;

/**
 * Background for a page section. Unlike Background, it starts transparent with no layers,
 * so a section adds decoration only when it asks for it.
 */
export function SectionBackground({ surface = "transparent", ...props }: SectionBackgroundProps) {
  return <Background surface={surface} {...props} />;
}
