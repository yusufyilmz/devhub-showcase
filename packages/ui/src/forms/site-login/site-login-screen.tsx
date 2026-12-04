"use client";

import type { ReactNode } from "react";

import { urls } from "@shared/config/urls";
import { useMessages } from "@shared/i18n/react";

import { LoginPanel } from "./login-panel";
import { LoginTitle } from "./login-title";
import { type LoginSiteId, loginSiteSettings } from "./site-settings";

function resolveLoginError(errors: Record<string, string>, error?: string) {
  return typeof error === "string" && Object.hasOwn(errors, error) ? (errors[error] ?? "") : "";
}

export function SiteLoginScreen({
  site,
  initialError,
  errorCode,
  brandActions,
  authFailed = false,
  googleEnabled = true,
  signInWithGoogle,
  localTestLogin = false,
}: {
  site: LoginSiteId;
  initialError?: string;
  errorCode?: string;
  brandActions?: ReactNode;
  authFailed?: boolean;
  googleEnabled?: boolean;
  signInWithGoogle?: (formData: FormData) => Promise<void>;
  localTestLogin?: boolean;
}) {
  const siteText = useMessages().login.siteLoginScreen[site];
  const settings = loginSiteSettings[site];
  const resolvedError =
    initialError ?? resolveLoginError(siteText.errors, authFailed ? "google_failed" : errorCode);

  return (
    <LoginPanel
      animateVisual={site === "my-dev-studio"}
      backHref={settings.backHref}
      backLabel={siteText.backLabel}
      brand={siteText.brand}
      brandActions={brandActions}
      contentId={settings.contentId}
      description={siteText.description}
      eyebrow={siteText.eyebrow}
      googleAction={googleEnabled ? (signInWithGoogle ?? urls.auth.google()) : undefined}
      initialError={resolvedError}
      localTestLogin={localTestLogin}
      sessionEndpoint={urls.auth.session()}
      submitLabel={siteText.submitLabel}
      successPath={settings.successPath}
      title={<LoginTitle emphasis={settings.titleEmphasis} lines={siteText.titleLines} />}
    />
  );
}
