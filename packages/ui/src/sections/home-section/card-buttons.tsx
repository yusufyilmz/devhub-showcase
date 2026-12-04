import type { ReactNode } from "react";

import type { Messages } from "@shared/i18n";

import type { PageAction } from "./types";

export type CardButton = "cv" | "pro" | "studio" | "templates";

export type CardButtonLabels = Messages["home"]["homePricingSection"]["buttons"];

export function cardButton(
  button: CardButton,
  action: PageAction,
  labels: CardButtonLabels,
): { href: string; label: ReactNode } {
  if (button === "pro") {
    return {
      href: action.signedIn ? "/studio/billing" : "/login",
      label: action.signedIn ? labels.trySandbox : labels.signInToTry,
    };
  }

  if (button === "cv") {
    return {
      href: action.href,
      label: (
        <>
          {labels.startCv} <span aria-hidden="true">↗</span>
        </>
      ),
    };
  }

  if (button === "templates") {
    return { href: action.href, label: labels.explore };
  }

  return { href: action.href, label: action.label };
}
