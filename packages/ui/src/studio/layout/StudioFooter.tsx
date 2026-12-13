import { ProductFooter } from "../../layout/footer/ProductFooter";
import type { StudioFooterProps } from "./types";

export function StudioFooter({ locale, footerLanguage }: StudioFooterProps) {
  return (
    <ProductFooter
      action={{ href: "/studio", signedIn: true }}
      language={footerLanguage}
      locale={locale}
    />
  );
}
