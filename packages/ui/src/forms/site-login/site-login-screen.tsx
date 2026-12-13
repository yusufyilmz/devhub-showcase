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
  const legal = useMessages().legal;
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
      notice={
        site === "my-dev-studio" ? (
          <div className="grid gap-xs text-xs leading-relaxed text-muted-foreground">
            {googleEnabled && <p>{legal.googleNotice}</p>}
            <p>
              {legal.notice}{" "}
              <a
                className="rounded-sm underline underline-offset-4 hover:text-foreground focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring"
                href="/auth/privacy"
              >
                {legal.privacy.title}
              </a>{" "}
              {legal.and}{" "}
              <a
                className="rounded-sm underline underline-offset-4 hover:text-foreground focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring"
                href="/auth/terms"
              >
                {legal.terms.title}
              </a>
              .
            </p>
          </div>
        ) : undefined
      }
      sessionEndpoint={urls.auth.session()}
      showProviderIcon={false}
      submitLabel={siteText.submitLabel}
      successPath={settings.successPath}
      title={<LoginTitle emphasis={settings.titleEmphasis} lines={siteText.titleLines} />}
    />
  );
}
