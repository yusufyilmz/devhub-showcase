import type { ReactNode } from "react";

import { ArrowUpRight } from "lucide-react";

import { Brand } from "../../navigation/brand";
import { Link } from "../../navigation/link";
import { Footer } from "./Footer";
import { FooterThemeMode } from "./FooterThemeMode";
import type { FooterLinkGroup } from "./types";

const defaults = {
  createWebsite: "Create your website",
  description: "Build something that feels like you, and manage it all in one place.",
  navigation: "Footer navigation",
};

export type ProductFooterProps = {
  footerGroups?: readonly FooterLinkGroup[];
  createHref?: string;
  language?: ReactNode;
  homeHref?: string;
  footerLabels?: Partial<typeof defaults> & { credit?: string };
};

export function ProductFooter({
  footerGroups,
  createHref,
  language,
  homeHref: home = "/",
  footerLabels,
}: ProductFooterProps) {
  const homeFooter = { ...defaults, ...footerLabels };
  return (
    <Footer
      action={
        createHref && (
          <Link
            className="inline-flex items-center gap-xs text-sm font-medium no-underline hover:underline"
            href={createHref}
            prefetch={false}
          >
            {homeFooter.createWebsite}
            <ArrowUpRight aria-hidden="true" size={14} />
          </Link>
        )
      }
      brand={<Brand href={home} />}
      contentClassName="mx-auto w-full max-w-[1200px]"
      credit={homeFooter.credit ?? `© ${new Date().getFullYear()} MyDevStudio`}
      description={homeFooter.description}
      groups={footerGroups}
      navigationLabel={homeFooter.navigation}
      settings={
        <div className="flex flex-wrap items-center gap-s md:me-[var(--footer-control-inset,0px)]">
          <FooterThemeMode />
          {language}
        </div>
      }
      viewport="responsive"
    />
  );
}
