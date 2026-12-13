"use client";

import { usePathname } from "next/navigation";
import { type ComponentProps, useEffect, useState } from "react";

import { PageShell } from "@shared/ui/page-shell";
import { SectionNavigator } from "@shared/ui_old/section-navigator";

import { getRouteAppearance } from "@/services/site/site-paths";

type SitePageShellProps = ComponentProps<typeof PageShell> & { customDomain: boolean };

export function SitePageShell({
  bodyClassName,
  customDomain,
  defaultTheme,
  defaultMode,
  ...props
}: SitePageShellProps) {
  const pathname = usePathname();
  const [hydrated, setHydrated] = useState(false);
  useEffect(() => setHydrated(true), []);
  // The root layout stays mounted across navigations. Use the server defaults through hydration
  // so rewritten URLs agree with the first paint, then follow navigation on the platform host.
  const appearance = customDomain
    ? { defaultMode: "light" as const }
    : hydrated && pathname
      ? getRouteAppearance(pathname)
      : { defaultMode, defaultTheme };

  return (
    <PageShell
      {...props}
      {...appearance}
      bodyClassName={[bodyClassName, appearance.defaultTheme && "platform-page-background"]
        .filter(Boolean)
        .join(" ")}
      navigation={<SectionNavigator />}
    />
  );
}
