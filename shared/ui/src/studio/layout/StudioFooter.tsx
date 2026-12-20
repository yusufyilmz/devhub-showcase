import { ProductFooter } from "../../layout/footer/ProductFooter";
import type { StudioFooterProps } from "./types";

export function StudioFooter({
  homeHref,
  footerGroups,
  footerLabels,
  footerLanguage,
}: StudioFooterProps) {
  return (
    <ProductFooter
      footerGroups={footerGroups}
      footerLabels={footerLabels}
      homeHref={homeHref}
      language={footerLanguage}
    />
  );
}
