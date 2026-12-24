import type { ReactNode } from "react";

import { ArrowUpRight } from "lucide-react";

import { Brand } from "../../navigation/brand";
import { Link } from "../../navigation/link";
import { PageFooter } from "../footer/PageFooter";
import type { FooterLinkGroup } from "../footer/types";

const defaults = {
  createWebsite: "Create your website",
  description: "Build something that feels like you, and manage it all in one place.",
  navigation: "Footer navigation",
};

export type MyStudioFooterProps = {
  footerGroups?: readonly FooterLinkGroup[];
  createHref?: string;
  language?: ReactNode;
  homeHref?: string;
  footerLabels?: Partial<typeof defaults> & { credit?: string };
};

/** The shared footer with the MyStudio brand and copy, for the Platform and Studio layouts. */
export function MyStudioFooter({
  footerGroups,
  createHref,
  language,
  homeHref = "/",
  footerLabels,
}: MyStudioFooterProps) {
  const copy = { ...defaults, ...footerLabels };
  return (
    <PageFooter
      action={
        createHref && (
          <Link
            className="inline-flex items-center gap-xs text-sm font-medium no-underline hover:underline"
            href={createHref}
            prefetch={false}
          >
            {copy.createWebsite}
            <ArrowUpRight aria-hidden="true" size={14} />
          </Link>
        )
      }
      brand={<Brand href={homeHref} />}
      className="border-t border-border/70 bg-card"
      credit={copy.credit ?? `© ${new Date().getFullYear()} MyStudio`}
      description={copy.description}
      groups={footerGroups}
      language={language}
      navigationLabel={copy.navigation}
    />
  );
}
