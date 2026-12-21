"use client";

import { useActionState, useId } from "react";

import { format, getMessages, type Locale, localeNames, locales } from "@internal/config/i18n";
import { Button } from "@mydevstudio/ui/button";
import { Label } from "@mydevstudio/ui/label";
import { SelectField, SelectItem } from "@mydevstudio/ui/select";

import type { LocaleSaveState } from "@/features/account/services/save-account-locale";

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
  const languageId = useId();
  const labels = getMessages(locale).studio.account;
  const target = locale === "tr" ? "en" : "tr";
  return (
    <form action={submit} className={compact ? "grid gap-xs" : "grid gap-md"}>
      {compact ? (
        <input name="locale" type="hidden" value={target} />
      ) : (
        <div className="grid gap-xs">
          <Label htmlFor={languageId}>{labels.language}</Label>
          <SelectField
            defaultValue={locale}
            disabled={pending}
            id={languageId}
            key={locale}
            name="locale"
          >
            {locales.map((option) => (
              <SelectItem key={option} lang={option} value={option}>
                {localeNames[option]}
              </SelectItem>
            ))}
          </SelectField>
        </div>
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
