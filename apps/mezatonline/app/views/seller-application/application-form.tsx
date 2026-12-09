"use client";

import { useActionState } from "react";

import { Input as SharedInput } from "@shared/ui/input";

import type { Locale, Messages } from "@mezatonline/i18n";

import { Banner } from "../../components/banner";
import { Button } from "../../components/button";
import { Input } from "../../components/input";
import { Label } from "../../components/label";
import type { FormAction, SellerApplicationState } from "../types/form-actions";

export function ApplicationForm({
  applyToSell,
  labels,
  locale,
  lot,
}: {
  applyToSell: FormAction<SellerApplicationState>;
  labels: Messages["sellerApplication"];
  locale: Locale;
  lot: string;
}) {
  const [state, submit, pending] = useActionState<SellerApplicationState, FormData>(applyToSell, {
    error: "",
  });
  const details = state.details;

  return (
    <form action={submit} aria-busy={pending} className="grid gap-5 sm:grid-cols-2">
      <SharedInput name="locale" type="hidden" unstyled value={locale} />
      <SharedInput name="lot" type="hidden" unstyled value={lot} />
      <fieldset className="grid gap-5 sm:col-span-2 sm:grid-cols-2">
        <legend className="mb-4 font-display text-xl">{labels.detailsLegend}</legend>
        <div className="grid gap-2">
          <Label htmlFor="display-name">{labels.displayName}</Label>
          <Input
            defaultValue={details?.display_name ?? ""}
            id="display-name"
            maxLength={120}
            name="displayName"
            required
          />
        </div>
        <div className="grid gap-2">
          <Label htmlFor="business-name">{labels.businessName}</Label>
          <Input
            autoComplete="organization"
            defaultValue={details?.business_name ?? ""}
            id="business-name"
            maxLength={160}
            name="businessName"
            required
          />
        </div>
        <div className="grid gap-2">
          <Label htmlFor="city">{labels.city}</Label>
          <Input
            autoComplete="address-level2"
            defaultValue={details?.city ?? ""}
            id="city"
            maxLength={80}
            name="city"
            required
          />
        </div>
      </fieldset>
      {state.error && (
        <Banner className="mb-0 sm:col-span-2" live="assertive" role="alert" variant="destructive">
          {state.error}
        </Banner>
      )}
      <Button
        className="min-h-11 justify-self-start sm:col-span-2"
        disabled={pending}
        type="submit"
      >
        {pending ? labels.submitting : labels.submit}
      </Button>
    </form>
  );
}
