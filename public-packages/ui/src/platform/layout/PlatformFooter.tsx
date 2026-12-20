import { ProductFooter } from "../../layout/footer/ProductFooter";
import type { PlatformFooterProps } from "./types";

export function PlatformFooter({
  footerGroups,
  createHref,
  footerLanguage,
  homeHref,
  footerLabels,
}: PlatformFooterProps) {
  return (
    <ProductFooter
      createHref={createHref}
      footerGroups={footerGroups}
      footerLabels={footerLabels}
      homeHref={homeHref}
      language={footerLanguage}
    />
  );
}
