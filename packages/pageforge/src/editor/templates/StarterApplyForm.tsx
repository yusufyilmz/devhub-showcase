"use client";

import { type FormEvent, startTransition, useActionState, useState } from "react";

import { getMessages, type Locale } from "@internal/config/i18n";
import { Button } from "@mystudio/ui/button";
import { Checkbox } from "@mystudio/ui/checkbox";
import { ArrowRight, FileText, Lock } from "@mystudio/ui/icons";
import { Label } from "@mystudio/ui/label";
import { SelectField, SelectItem } from "@mystudio/ui/select";

import { SiteHandleField, SiteNameField } from "../shared/SiteFields";

export type StarterApplyIssue =
  | "title"
  | "handle"
  | "pages"
  | "look"
  | "starter"
  | "duplicate"
  | "capacity"
  | "paused"
  | "save";

const messages: Record<StarterApplyIssue, string> = {
  capacity: "Your plan limit has been reached. Free a site slot, then try again.",
  duplicate: "That site handle is already taken. Choose a different handle and try again.",
  handle: "Enter a valid site handle using letters, numbers, and hyphens.",
  look: "Choose one of the offered looks and try again.",
  pages: "Include at least one page and choose an included page as the homepage.",
  paused: "Site creation is temporarily paused. Try again later.",
  save: "We couldn’t confirm that the site was saved. Try again with the same details.",
  starter: "This starter version is unavailable. Select a current starter to continue.",
  title: "Enter a site name of 1–120 characters.",
};

export function StarterApplyForm({
  action,
  pages,
  locale = "en",
  requestId,
}: {
  action: (previous: StarterApplyIssue | null, form: FormData) => Promise<StarterApplyIssue>;
  pages: readonly { key: string; title: string; optional?: boolean }[];
  requestId: string;
  locale?: Locale;
}) {
  const labels = getMessages(locale).studio.sites;
  const [issue, submit, pending] = useActionState(action, null);
  const [included, setIncluded] = useState(() =>
    pages.filter((page) => !page.optional).map((page) => page.key),
  );
  const [preferredHome, setPreferredHome] = useState(included[0]);
  const selected = pages.filter((page) => included.includes(page.key));
  const home = selected.find((page) => page.key === preferredHome) ?? selected[0];
  const single = selected.length === 1 ? home : undefined;
  const handleIssue = issue === "duplicate" || issue === "handle";

  function submitWithoutReset(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    // A returned issue is a retry of the same form. Keep the entered values in the browser.
    const form = new FormData(event.currentTarget);
    startTransition(() => submit(form));
  }

  return (
    <form
      action={submit}
      className="grid max-w-lg gap-sm rounded-xl border border-border bg-card p-lg"
      onSubmit={submitWithoutReset}
    >
      <input name="requestId" type="hidden" value={requestId} />
      {issue && (
        <p id="starter-apply-issue" role="alert">
          {messages[issue]}
        </p>
      )}
      <h3 className="text-xl font-semibold">{labels.destination}</h3>
      <SiteNameField
        aria-describedby={issue === "title" ? "starter-apply-issue" : undefined}
        aria-invalid={issue === "title" || undefined}
        placeholder="Your site name"
      />
      <SiteHandleField
        aria-describedby={handleIssue ? "starter-apply-issue" : "starter-handle-tip"}
        aria-invalid={handleIssue || undefined}
        placeholder="your-site"
        required={false}
      />
      <p className="text-sm text-muted-foreground" id="starter-handle-tip">
        {labels.optional}
      </p>
      {pages.length === 1 && home ? (
        <>
          <input name="page" type="hidden" value={home.key} />
          <input name="home" type="hidden" value={home.key} />
          <div data-home="">
            <FileText size={20} />
            <strong>{home.title}</strong>
            <span>Homepage</span>
          </div>
        </>
      ) : (
        <>
          <fieldset
            aria-describedby={issue === "pages" ? "starter-apply-issue" : undefined}
            className="grid gap-xs"
          >
            <legend>Pages to include</legend>
            {pages.map((page) => (
              <Label className="flex items-center gap-xs" key={page.key}>
                <Checkbox
                  checked={included.includes(page.key)}
                  name="page"
                  onCheckedChange={(checked) =>
                    setIncluded((old) =>
                      checked ? [...old, page.key] : old.filter((key) => key !== page.key),
                    )
                  }
                  value={page.key}
                />
                {page.title}
                {page.optional && " (optional)"}
              </Label>
            ))}
          </fieldset>
          <Label className="grid gap-xs">
            Homepage
            <SelectField
              aria-describedby={issue === "pages" ? "starter-apply-issue" : undefined}
              aria-invalid={issue === "pages" || undefined}
              disabled={!home}
              name="home"
              onValueChange={(choice) => setPreferredHome(choice)}
              value={home?.key ?? ""}
            >
              {selected.map((page) => (
                <SelectItem key={page.key} value={page.key}>
                  {page.title}
                </SelectItem>
              ))}
            </SelectField>
          </Label>
        </>
      )}
      <NextStep count={selected.length} pending={pending} single={single} />
    </form>
  );
}

function NextStep({
  count,
  pending,
  single,
}: {
  count: number;
  pending: boolean;
  single?: { title: string };
}) {
  return (
    <div className="grid gap-sm">
      <div aria-live="polite" className="text-sm text-muted-foreground">
        {!count
          ? "Select at least one page."
          : single
            ? "Page Builder opens next. You can add more pages in Site Builder."
            : `Site Builder opens with ${count} pages. Select a page there to edit it.`}
      </div>
      <Button disabled={pending || !count} type="submit">
        {pending
          ? "Creating site…"
          : single
            ? `Create site and edit ${single.title}`
            : "Create site and manage pages"}
        <ArrowRight />
      </Button>
      <small className="flex items-center justify-center gap-xs text-muted-foreground">
        <Lock size={13} /> Private until you publish
      </small>
    </div>
  );
}
