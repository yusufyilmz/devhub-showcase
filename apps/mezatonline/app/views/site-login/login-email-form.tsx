"use client";

import { useActionState, useState } from "react";

import { Input as SharedInput } from "@shared/ui/input";
import { CircleAlert, Eye, EyeOff, LogIn } from "lucide-react";

import type { Messages } from "@mezatonline/i18n";
import type { Locale } from "@mezatonline/i18n/locale";

import { Alert, AlertDescription } from "../../components/alert";
import { Button } from "../../components/button";
import { DecorativeIcon } from "../../components/decorative-icon";
import { Input } from "../../components/input";
import { Label } from "../../components/label";
import type { FormAction, SignInState } from "../types/form-actions";

export function LoginEmailForm({
  disabled,
  locale,
  lot,
  messages,
  signIn,
}: {
  disabled?: boolean;
  locale: Locale;
  lot: string;
  messages: Messages;
  signIn: FormAction<SignInState>;
}) {
  const [state, submit, pending] = useActionState(signIn, {
    message: "",
    status: "idle",
  });
  const [showPassword, setShowPassword] = useState(false);
  const common = messages.common;
  const busy = disabled || pending;

  return (
    <form action={submit} aria-busy={pending} className="grid gap-sm">
      <SharedInput name="lot" type="hidden" unstyled value={lot} />
      <SharedInput name="locale" type="hidden" unstyled value={locale} />
      <Label className="grid gap-xs text-sm font-medium">
        {common.email}
        <Input
          aria-invalid={state.status === "error" || undefined}
          autoComplete="email"
          className="h-11 text-base sm:text-sm"
          disabled={busy}
          name="email"
          required
          type="email"
        />
      </Label>
      <div className="auth-password relative">
        <Label className="grid gap-xs text-sm font-medium">
          {common.password}
          <Input
            aria-invalid={state.status === "error" || undefined}
            autoComplete="current-password"
            className="h-11 pe-12 text-base sm:text-sm"
            disabled={busy}
            name="password"
            required
            type={showPassword ? "text" : "password"}
          />
        </Label>
        <Button
          aria-label={showPassword ? common.hidePassword : common.showPassword}
          className="absolute end-1.5 bottom-1.5"
          disabled={busy}
          onClick={() => setShowPassword((value) => !value)}
          size="icon-sm"
          type="button"
          variant="ghost"
        >
          <DecorativeIcon icon={showPassword ? EyeOff : Eye} />
        </Button>
      </div>
      <Button className="min-h-11 w-full" disabled={busy} type="submit">
        <DecorativeIcon className="rtl:-scale-x-100" icon={LogIn} />
        {pending ? common.signInPending : common.signIn}
      </Button>
      <div aria-live="polite" className="min-h-12">
        {state.message ? (
          <Alert variant="destructive">
            <DecorativeIcon icon={CircleAlert} />
            <AlertDescription>{state.message}</AlertDescription>
          </Alert>
        ) : null}
      </div>
    </form>
  );
}
