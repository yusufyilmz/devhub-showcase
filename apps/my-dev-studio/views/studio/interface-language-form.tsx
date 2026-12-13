"use client";

import { useActionState } from "react";

import { format, getMessages, type Locale, localeNames, locales } from "@shared/i18n";
import { Button } from "@shared/ui/button";
import { Label } from "@shared/ui/label";
import { NativeSelect } from "@shared/ui_old/native-select";

import type { LocaleSaveState } from "@/services/account/save-account-locale";

export function InterfaceLanguageForm({
  action,
  compact = false,
  locale,
}: {
  action: (previous: LocaleSaveState, form: FormData) => Promise<LocaleSaveState>;
  compact?: boolean;
  locale: Locale;
}) {
  const [state, submit, pending] = useActionState(action, {});
  const labels = getMessages(locale).studio.account;
  const target = locale === "tr" ? "en" : "tr";
  return (
    <form action={submit} className={compact ? "grid gap-xs" : "grid gap-md"}>
      {compact ? (
        <input name="locale" type="hidden" value={target} />
      ) : (
        <Label className="grid gap-xs">
          {labels.language}
          <NativeSelect defaultValue={locale} disabled={pending} key={locale} name="locale">
            {locales.map((option) => (
              <option key={option} lang={option} value={option}>
                {localeNames[option]}
              </option>
            ))}
          </NativeSelect>
        </Label>
      )}
      <Button
        aria-label={
          compact ? format(labels.switchTo, { language: localeNames[target] }) : undefined
        }
        className="w-fit whitespace-normal"
        disabled={pending}
        lang={compact && !pending ? target : locale}
        size={compact ? "sm" : "default"}
        type="submit"
        variant={compact ? "ghost" : "default"}
      >
        {pending ? labels.saving : compact ? localeNames[target] : labels.save}
      </Button>
      {state.error && (
        <p className="max-w-xs text-sm text-destructive" role="alert">
          {labels.errors[state.error]}
        </p>
      )}
      {!compact && state.saved && <p role="status">{labels.saved}</p>}
    </form>
  );
}
