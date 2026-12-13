import { ProductFooter } from "../../layout/footer/ProductFooter";
import type { PlatformFooterProps } from "./types";

export function PlatformFooter({
  action = { href: "/login", signedIn: false },
  createHref,
  footerLanguage,
  locale,
}: PlatformFooterProps) {
  return (
    <ProductFooter
      action={action}
      createHref={createHref}
      language={footerLanguage}
      locale={locale}
    />
  );
}
