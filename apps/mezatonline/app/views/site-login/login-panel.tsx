"use client";

import { useState } from "react";

import { Input } from "@shared/ui/input";
import { cn } from "cn";
import { LockKeyhole } from "lucide-react";

import type { Locale, Messages } from "@mezatonline/i18n";

import { Alert, AlertDescription } from "../../components/alert";
import { Button } from "../../components/button";
import { Card } from "../../components/card";
import type { FormAction, SignInState } from "../types/form-actions";
import { GoogleSignInIcon } from "./google-sign-in-icon";
import { LoginEmailForm } from "./login-email-form";
import { LoginTitle } from "./login-title";
import { MarketplaceLoginVisual } from "./marketplace-login-visual";

export function LoginPanel({
  authFailed,
  backHref,
  backLabel,
  googleEnabled,
  localTestLogin,
  locale,
  lot,
  messages,
  signIn,
  signInWithGoogle,
  signInWithLocalTest,
}: {
  authFailed: boolean;
  backHref: string;
  backLabel: string;
  googleEnabled: boolean;
  localTestLogin: boolean;
  locale: Locale;
  lot: string;
  messages: Messages;
  signIn: FormAction<SignInState>;
  signInWithGoogle: (formData: FormData) => Promise<void>;
  signInWithLocalTest: (formData: FormData) => Promise<void>;
}) {
  const [googleBusy, setGoogleBusy] = useState(false);
  const [localBusy, setLocalBusy] = useState(false);
  const busy = googleBusy || localBusy;
  const copy = messages.signIn;
  const callbackError = authFailed ? messages.auth.callbackFailed : "";
  const emphasis = copy.titleEmphasis === "second" ? "second" : "none";

  const panel = (
    <div
      className="auth-login grid min-w-0 content-start gap-md p-lg text-card-foreground md:p-xl"
      id="auth-content"
    >
      <div className="grid gap-xs">
        <h1 className="font-display text-4xl leading-tight tracking-tight wrap-anywhere sm:text-5xl">
          <LoginTitle emphasis={emphasis} lines={[copy.titleLine1, copy.titleLine2]} />
        </h1>
        <p className="max-w-prose text-base leading-relaxed text-muted-foreground">{copy.lead}</p>
        <p className="max-w-prose text-sm leading-relaxed text-muted-foreground">
          {copy.accessNote}
        </p>
      </div>
      <div aria-live="assertive" className="min-h-12">
        {callbackError ? (
          <Alert variant="destructive">
            <AlertDescription>{callbackError}</AlertDescription>
          </Alert>
        ) : null}
      </div>
      {googleEnabled ? (
        <form
          action={signInWithGoogle}
          aria-busy={googleBusy}
          className="google-login-form grid gap-sm"
          onSubmit={() => setGoogleBusy(true)}
        >
          <Input name="locale" type="hidden" unstyled value={locale} />
          <Input name="lot" type="hidden" unstyled value={lot} />
          <Button className="min-h-11 w-full" disabled={busy} type="submit" variant="outline">
            <GoogleSignInIcon />
            {messages.auth.continueWithGoogle}
          </Button>
          <span className="login-separator flex items-center gap-sm text-center text-xs text-muted-foreground before:h-px before:flex-1 before:bg-border/75 after:h-px after:flex-1 after:bg-border/75">
            {copy.orEmail}
          </span>
        </form>
      ) : null}
      <LoginEmailForm
        disabled={busy}
        locale={locale}
        lot={lot}
        messages={messages}
        signIn={signIn}
      />
      {localTestLogin ? (
        <form
          action={signInWithLocalTest}
          className="local-test-login grid gap-xs"
          onSubmit={() => setLocalBusy(true)}
        >
          <Input name="locale" type="hidden" unstyled value={locale} />
          <Input name="lot" type="hidden" unstyled value={lot} />
          <Button className="min-h-11 w-full" disabled={busy} type="submit" variant="outline">
            {localBusy ? copy.localTestPending : copy.localTestUser}
          </Button>
          <p className="text-xs text-muted-foreground">{copy.localTestNote}</p>
        </form>
      ) : null}
      <a
        className="w-fit rounded-sm text-sm text-brand-accent underline underline-offset-4 transition-colors duration-theme ease-theme hover:text-primary focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring"
        href={backHref}
      >
        {backLabel}
      </a>
    </div>
  );

  return (
    <div className="login-page mx-auto my-[clamp(1rem,6vh,4rem)] w-[calc(100%-2rem)] max-w-xl text-foreground min-[900px]:max-w-6xl">
      <Card className="login-layout grid gap-0 overflow-hidden rounded-3xl bg-card py-0 shadow-lg min-[900px]:grid-cols-[minmax(0,40rem)_minmax(16rem,22rem)]">
        {panel}
        <aside
          aria-label={copy.title}
          className={cn(
            "login-visual hidden min-w-0 items-end border-s border-border/75 bg-radial-[at_75%_20%] from-secondary via-card to-primary/10 p-xl min-[900px]:grid",
            "grid-rows-[minmax(10rem,1fr)_auto] gap-lg",
          )}
        >
          <MarketplaceLoginVisual />
          <div className="relative grid gap-md">
            <span className="grid size-11 place-items-center rounded-xl border border-primary/20 bg-card text-brand-accent shadow-sm">
              <LockKeyhole aria-hidden="true" className="size-5" />
            </span>
            <p className="max-w-xs font-display text-3xl leading-tight tracking-tight text-balance">
              {copy.visualTitle}
            </p>
            <p className="max-w-xs text-sm leading-relaxed text-muted-foreground">
              {copy.visualLead}
            </p>
          </div>
        </aside>
      </Card>
    </div>
  );
}
