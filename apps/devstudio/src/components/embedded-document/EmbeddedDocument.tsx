import type { PageShellOptions } from "../page-shell/types";
import { useEmbeddedDocumentTheme } from "./use-embedded-theme";

export function EmbeddedDocument({
  appearance,
  bodyClassName,
  children,
  documentLanguage,
  portfolioTheme,
}: Pick<
  PageShellOptions,
  "appearance" | "bodyClassName" | "children" | "documentLanguage" | "portfolioTheme"
>) {
  useEmbeddedDocumentTheme({ appearance, documentLanguage, portfolioTheme });
  return <div className={bodyClassName}>{children}</div>;
}
