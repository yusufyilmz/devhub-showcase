"use client";

import { usePathname } from "next/navigation";

import { StudioCompanion } from "@internal/assistant/companion/ui";
import type { Locale } from "@internal/config/i18n";

import { sitesPath } from "@/features/pageforge/routes";

// The Studio layout persists across client navigations. Keep the launcher and
// chat return path in sync with the current page, including back and forward.
export function StudioRouteCompanion({ locale }: { locale: Locale }) {
  const path = usePathname();
  if (path === "/studio/chat" || path.endsWith("/edit") || path.endsWith("/preview")) return null;
  const builder = path === sitesPath || path.startsWith(`${sitesPath}/`);
  return (
    <div
      className={
        builder
          ? "contents [@media(max-width:64rem)]:[--agent-companion-bottom:calc(4.5rem+env(safe-area-inset-bottom))] [@media(max-width:64rem)]:[[data-page=studio]:has([data-dock]_[aria-expanded=true])_&]:[--agent-companion-bottom:calc(4.5rem+min(58dvh,30rem)+env(safe-area-inset-bottom))]"
          : "contents"
      }
    >
      <StudioCompanion
        defaultSide={builder ? "left" : "right"}
        locale={locale}
        origin={path}
        paused={builder}
        signedIn
      />
    </div>
  );
}
