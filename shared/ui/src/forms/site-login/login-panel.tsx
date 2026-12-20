"use client";

import "./auth-login.css";

import { type ReactNode, useState } from "react";
import { useFormStatus } from "react-dom";

import { ArrowUpRight, Eye, EyeOff, FileText, LockKeyhole } from "lucide-react";

import { Button } from "../../actions/button";
import { Background } from "../../layout/background";
import { Separator } from "../../layout/separator";
import { cn } from "../../styles/cn";
import { Input } from "../input";
import { Label } from "../label";
import { loginLabels } from "./labels";

function LoginVisualPreview() {
  return (
    <div aria-hidden="true" className="login-preview-stage">
      <div className="login-preview-portfolio">
        <div className="login-preview-browser">
          <span />
          <span />
          <span />
        </div>
        <div className="login-preview-profile">
          <span className="login-preview-avatar" />
          <span className="login-preview-lines" />
        </div>
        <div className="login-preview-projects">
          <span />
          <span />
        </div>
      </div>
      <div className="login-preview-cv">
        <FileText size={22} />
        <span>CV</span>
        <span className="login-preview-lines" />
      </div>
    </div>
  );
}

function GoogleSignInButton({
  busy,
  showIcon,
  label,
}: {
  busy: boolean;
  showIcon: boolean;
  label: string;
}) {
  const { pending } = useFormStatus();
  return (
    <Button
      className="min-h-[46px] w-full border-muted-foreground"
      disabled={busy || pending}
      type="submit"
      variant="outline"
    >
      {showIcon && (
        <svg aria-hidden="true" height="20" viewBox="0 0 24 24" width="20">
          <path
            d="M21.6 12.23c0-.71-.06-1.39-.18-2.05H12v3.88h5.38a4.6 4.6 0 0 1-2 3.02v2.51h3.24c1.9-1.75 2.98-4.33 2.98-7.36Z"
            fill="#4285F4"
          />
          <path
            d="M12 22c2.7 0 4.96-.9 6.62-2.41l-3.24-2.51c-.9.6-2.05.96-3.38.96-2.61 0-4.82-1.76-5.61-4.12H3.04v2.59A10 10 0 0 0 12 22Z"
            fill="#34A853"
          />
          <path
            d="M6.39 13.92A6 6 0 0 1 6.08 12c0-.67.11-1.31.31-1.92V7.49H3.04A10 10 0 0 0 2 12c0 1.61.38 3.14 1.04 4.51l3.35-2.59Z"
            fill="#FBBC05"
          />
          <path
            d="M12 5.96c1.47 0 2.79.51 3.82 1.5l2.86-2.86A9.6 9.6 0 0 0 12 2a10 10 0 0 0-8.96 5.49l3.35 2.59C7.18 7.72 9.39 5.96 12 5.96Z"
            fill="#EA4335"
          />
        </svg>
      )}
      {label}
    </Button>
  );
}

export function LoginPanel({
  initialError = "",
  labels,
  googleAction,
  sessionEndpoint,
  successPath,
  title,
  description,
  eyebrow = "WELCOME BACK",
  submitLabel = "Sign in",
  backHref = "/",
  backLabel = "← Back",
  contentId = "auth-content",
  brand,
  brandActions,
  backgroundMotion,
  localTestEndpoint,
  animateVisual = false,
  notice,
  showHeading = true,
  showProviderIcon = true,
}: {
  initialError?: string;
  labels?: Partial<typeof loginLabels>;
  googleAction?: string | ((formData: FormData) => Promise<void>);
  sessionEndpoint: string;
  successPath: string;
  title: ReactNode;
  description: ReactNode;
  eyebrow?: string;
  submitLabel?: string;
  backHref?: string;
  backLabel?: string;
  contentId?: string;
  brand?: string;
  brandActions?: ReactNode;
  /** Optional Orbs artwork behind the form, static or with a decorative float. */
  backgroundMotion?: "static" | "float";
  localTestEndpoint?: string;
  animateVisual?: boolean;
  notice?: ReactNode;
  showHeading?: boolean;
  showProviderIcon?: boolean;
}) {
  const copy = { ...loginLabels, ...labels };
  const [submitError, showError] = useState<string>();
  const error = submitError ?? initialError;
  const [busy, setBusy] = useState(false);
  const [showPassword, setShowPassword] = useState(false);
  const panel = (
    <main
      className={cn(
        "auth-login grid w-full min-w-0 content-start gap-md p-6 text-card-foreground md:p-xl",
        backgroundMotion && "relative isolate overflow-hidden",
        !brand && "mx-auto my-lg max-w-md rounded-lg border border-border/75 bg-card shadow-sm",
      )}
      id={contentId}
    >
      {backgroundMotion && (
        <Background
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 -z-10"
          data-login-background={backgroundMotion}
          effect="orbs"
          radius="none"
          surface="transparent"
        />
      )}
      <div className={showHeading ? "grid gap-xs" : "sr-only"}>
        <p className="text-xs font-semibold tracking-wider text-muted-foreground">{eyebrow}</p>
        <h1 className="text-3xl leading-tight font-semibold tracking-tight wrap-anywhere sm:text-4xl">
          {title}
        </h1>
        <p className="max-w-prose text-sm leading-relaxed text-muted-foreground">{description}</p>
      </div>
      {googleAction && (
        <form
          action={googleAction}
          className="google-login-form grid gap-sm"
          method={typeof googleAction === "string" ? "post" : undefined}
          onSubmit={() => {
            if (typeof googleAction === "string") {
              showError("");
              setBusy(true);
            }
          }}
        >
          <GoogleSignInButton busy={busy} label={copy.google} showIcon={showProviderIcon} />
          <div className="login-separator flex items-center gap-sm text-center text-sm text-muted-foreground">
            <Separator className="min-w-0 flex-1" />
            <span>{copy.orEmail}</span>
            <Separator className="min-w-0 flex-1" />
          </div>
        </form>
      )}
      <form
        action={sessionEndpoint}
        className="grid gap-sm"
        method="post"
        onSubmit={async (event) => {
          event.preventDefault();
          showError("");
          setBusy(true);
          const fields = new FormData(event.currentTarget);
          try {
            const response = await fetch(sessionEndpoint, {
              body: JSON.stringify({
                email: fields.get("email"),
                password: fields.get("password"),
              }),
              headers: { "Content-Type": "application/json" },
              method: "POST",
            });
            const result = await response.json();
            if (!response.ok) throw new Error(result.error);
            window.location.assign(successPath);
          } catch (reason) {
            showError(reason instanceof Error ? reason.message : copy.failure);
          } finally {
            setBusy(false);
          }
        }}
      >
        <Label className="grid gap-xs">
          {copy.email}
          <Input
            autoComplete="username"
            className="text-base sm:text-sm"
            name="email"
            placeholder={copy.emailPlaceholder}
            required
            type="email"
          />
        </Label>
        <div className="auth-password relative">
          <Label className="grid gap-xs">
            {copy.password}
            <Input
              autoComplete="current-password"
              className="pe-10 text-base sm:text-sm"
              name="password"
              placeholder="••••••••"
              required
              type={showPassword ? "text" : "password"}
            />
          </Label>
          <Button
            aria-label={showPassword ? copy.hidePassword : copy.showPassword}
            className="absolute end-1 bottom-1"
            onClick={() => setShowPassword(!showPassword)}
            presentation="icon"
            size="sm"
            type="button"
            variant="ghost"
          >
            {showPassword ? <EyeOff aria-hidden="true" /> : <Eye aria-hidden="true" />}
          </Button>
        </div>
        <Button className="min-h-[46px] w-full" disabled={busy} type="submit">
          {busy ? copy.signingIn : submitLabel}
        </Button>
        {error && (
          <p
            className="rounded-lg border border-border bg-card px-4 py-3 text-sm text-destructive-text"
            role="alert"
          >
            {error}
          </p>
        )}
      </form>
      {localTestEndpoint && (
        <div className="local-test-login grid gap-xs">
          <Button
            className="min-h-11 w-full"
            disabled={busy}
            onClick={async () => {
              showError("");
              setBusy(true);
              try {
                const response = await fetch(localTestEndpoint, { method: "POST" });
                const result = await response.json();
                if (!response.ok) throw new Error(result.error);
                window.location.assign(successPath);
              } catch (reason) {
                showError(reason instanceof Error ? reason.message : copy.localFailure);
                setBusy(false);
              }
            }}
            type="button"
            variant="outline"
          >
            {busy ? copy.signingIn : copy.localLogin}
          </Button>
          <p className="text-xs text-muted-foreground">{copy.localNotice}</p>
        </div>
      )}
      {notice}
      <Button className="w-fit" href={backHref} variant="text">
        {backLabel}
      </Button>
    </main>
  );

  if (!brand) {
    return panel;
  }

  return (
    <div className="login-page mx-auto my-[clamp(1rem,6vh,4rem)] w-[calc(100%-2rem)] max-w-md text-foreground min-[761px]:max-w-5xl">
      <div className="login-brand mb-sm flex flex-wrap items-center justify-between gap-sm">
        <span className="login-brand-name flex min-w-0 items-center gap-xs text-sm font-semibold tracking-tight">
          <span className="login-brand-mark grid size-8 shrink-0 place-items-center rounded-lg border border-primary/20 bg-primary/10 text-primary">
            <ArrowUpRight aria-hidden="true" size={18} />
          </span>
          {brand}
        </span>
        {brandActions}
      </div>
      <div className="login-layout grid overflow-hidden rounded-xl border border-border/75 bg-card shadow-sm min-[761px]:grid-cols-[minmax(0,1fr)_minmax(0,0.9fr)]">
        {panel}
        <aside
          aria-label={copy.access}
          className={cn(
            "login-visual hidden min-w-0 items-end border-s border-border/75 bg-linear-to-br from-muted/60 to-primary/10 p-xl min-[761px]:grid",
            animateVisual && "grid-rows-[minmax(10rem,1fr)_auto] gap-lg",
          )}
        >
          {animateVisual && <LoginVisualPreview />}
          <div className="relative grid gap-md">
            <LockKeyhole aria-hidden="true" className="size-8 text-primary" />
            <p className="text-sm font-semibold tracking-wide text-primary">{brand}</p>
            <p className="max-w-xs text-3xl leading-tight font-semibold tracking-tight">
              {copy.visualTitle}
            </p>
            <p className="max-w-xs text-sm leading-relaxed text-muted-foreground">
              {copy.visualDescription}
            </p>
          </div>
        </aside>
      </div>
    </div>
  );
}
