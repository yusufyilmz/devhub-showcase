"use client";

import { usePathname } from "next/navigation";
import { type ComponentProps, useState } from "react";

import { Navigator } from "@mydevstudio/ui/navigator";

import { getRouteAppearance } from "../../features/site/utils/site-paths";
import { PageShell } from "../page-shell";

type SitePageShellProps = ComponentProps<typeof PageShell> & { customDomain: boolean };
const portfolioAnchor = (index: number) => `page-section-${index}`;

export function SitePageShell({
  bodyClassName,
  customDomain,
  defaultTheme,
  defaultMode,
  ...props
}: SitePageShellProps) {
  const pathname = usePathname();
  // The root layout stays mounted across navigations. Its server defaults (including
  // a portfolio's saved mode) belong only to the original URL, even after hydration.
  const [initialPathname] = useState(pathname);
  const appearance = customDomain
    ? { defaultMode: "light" as const }
    : pathname && pathname !== initialPathname
      ? getRouteAppearance(pathname)
      : { defaultMode, defaultTheme };

  return (
    <PageShell
      {...props}
      {...appearance}
      bodyClassName={[bodyClassName, appearance.defaultTheme && "platform-page-background"]
        .filter(Boolean)
        .join(" ")}
      navigation={<Navigator getFallbackId={portfolioAnchor} />}
    />
  );
}
