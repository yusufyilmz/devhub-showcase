import type { PageShellOptions } from "../layout/types";
import { useEmbeddedDocumentTheme } from "./useEmbeddedTheme";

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
