"use client";

import { useActionState } from "react";

import type { Locale } from "@internal/config/i18n";
import { ReviewDraft } from "@internal/pageforge/site-builder";
import { Button } from "@mydevstudio/ui/button";
import { Input } from "@mydevstudio/ui/input";
import { Label } from "@mydevstudio/ui/label";

import { sitesPath } from "@/features/pageforge/routes";
import type { TransferReview } from "@/features/pageforge/site-builder/transfer-source";

const labels = {
  headline: "Headline",
  intro: "Summary and About",
  name: "Name",
  projects: "Website projects",
};
const errors = {
  capacity: "The copy exceeds your site, page, image storage or collection limit.",
  changed: "The source changed or the review expired. Review the latest content to continue.",
  duplicate: "That site handle is already taken.",
  invalid: "Check the reviewed file, handle and confirmation.",
  paused: "Site creation is temporarily paused.",
};
const panel = "grid gap-md rounded-xl border border-border bg-card p-lg";

export function SiteImportView({
  apply,
  locale,
  error,
  review,
}: {
  apply: (form: FormData) => Promise<void>;
  error?: string;
  locale?: Locale;
  review: (previous: TransferReview | null, form: FormData) => Promise<TransferReview>;
}) {
  // A second review must not send the previous file back alongside the new upload.
  const [result, action, pending] = useActionState(
    (_previous: TransferReview | null, form: FormData) => review(null, form),
    null,
  );
  return (
    <main
      className="mx-auto grid w-full max-w-4xl gap-lg px-md py-xl"
      id="admin-content"
      tabIndex={-1}
    >
      <div>
        <Button href={sitesPath} variant="link">
          All sites
        </Button>
        <h1 className="text-3xl font-semibold">Import a site</h1>
      </div>
      {error && Object.hasOwn(errors, error) && (
        <p role="alert">{errors[error as keyof typeof errors]}</p>
      )}
      {result && "error" in result && <p role="alert">{result.error}</p>}
      {result && !("error" in result) && (
        <ReviewDraft apply={apply} locale={locale} result={result} />
      )}
      <div className="grid items-start gap-md sm:grid-cols-2">
        <section className={panel}>
          <h2 className="text-xl font-semibold">Your portfolio</h2>
          <form action={action}>
            <input name="mode" type="hidden" value="published" />
            <Button disabled={pending} type="submit">
              Review published portfolio
            </Button>
          </form>
          <form action={action} className="grid gap-sm border-t border-border pt-md">
            <input name="mode" type="hidden" value="draft" />
            <fieldset className="grid gap-xs">
              <legend className="mb-xs font-medium">Choose fields from your private draft</legend>
              {Object.entries(labels).map(([field, label]) => (
                <Label className="flex items-center gap-sm" key={field}>
                  <input name="field" type="checkbox" value={field} />
                  {label}
                </Label>
              ))}
            </fieldset>
            <Button className="w-fit" disabled={pending} type="submit" variant="outline">
              Review selected draft fields
            </Button>
          </form>
        </section>
        <section className={panel}>
          <h2 className="text-xl font-semibold">PageForge file</h2>
          <form action={action} className="grid gap-md">
            <input name="mode" type="hidden" value="file" />
            <Label className="grid gap-xs">
              JSON file
              <span className="text-sm text-muted-foreground">
                Up to 3.9 MB for site files or 500 KB for legacy sections
              </span>
              <Input
                accept="application/json,.json"
                aria-label="JSON file"
                name="file"
                required
                type="file"
              />
            </Label>
            <Button className="w-fit" disabled={pending} type="submit">
              Review file
            </Button>
          </form>
        </section>
      </div>
    </main>
  );
}
