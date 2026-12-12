"use client";

import { type FormEvent, startTransition, useActionState } from "react";

import { Button } from "@shared/ui/button";
import { Checkbox } from "@shared/ui/checkbox";
import { Input } from "@shared/ui/input";
import { Label } from "@shared/ui/label";
import { NativeSelect } from "@shared/ui_old/native-select";

export type StarterApplyIssue =
  | "title"
  | "handle"
  | "pages"
  | "starter"
  | "duplicate"
  | "capacity"
  | "paused"
  | "save";

const messages: Record<StarterApplyIssue, string> = {
  capacity: "Your plan limit has been reached. Free a site slot, then try again.",
  duplicate: "That site handle is already taken. Choose a different handle and try again.",
  handle: "Enter a valid site handle using letters, numbers, and hyphens.",
  pages: "Include at least one page and choose an included page as the homepage.",
  paused: "Site creation is temporarily paused. Try again later.",
  save: "We couldn’t confirm that the site was saved. Try again with the same details.",
  starter: "This starter version is unavailable. Select a current starter to continue.",
  title: "Enter a site name of 1–120 characters.",
};

export function StarterApplyForm({
  action,
  pages,
  requestId,
}: {
  action: (previous: StarterApplyIssue | null, form: FormData) => Promise<StarterApplyIssue>;
  pages: readonly { key: string; title: string; optional?: boolean }[];
  requestId: string;
}) {
  const [issue, submit, pending] = useActionState(action, null);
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
      <Label className="grid gap-xs">
        Site name
        <Input
          aria-describedby={issue === "title" ? "starter-apply-issue" : undefined}
          aria-invalid={issue === "title" || undefined}
          maxLength={120}
          name="title"
          required
        />
      </Label>
      <Label className="grid gap-xs">
        Site handle
        <Input
          aria-describedby={handleIssue ? "starter-apply-issue" : undefined}
          aria-invalid={handleIssue || undefined}
          maxLength={50}
          minLength={3}
          name="handle"
          required
        />
      </Label>
      <fieldset
        aria-describedby={issue === "pages" ? "starter-apply-issue" : undefined}
        className="grid gap-xs"
      >
        <legend>Pages to include</legend>
        {pages.map((page) => (
          <Label className="flex items-center gap-xs" key={page.key}>
            <Checkbox defaultChecked={!page.optional} name="page" value={page.key} />
            {page.title}
            {page.optional && " (optional)"}
          </Label>
        ))}
      </fieldset>
      <Label className="grid gap-xs">
        Homepage
        <NativeSelect
          aria-describedby={issue === "pages" ? "starter-apply-issue" : undefined}
          aria-invalid={issue === "pages" || undefined}
          defaultValue={pages[0]?.key}
          name="home"
        >
          {pages.map((page) => (
            <option key={page.key} value={page.key}>
              {page.title}
            </option>
          ))}
        </NativeSelect>
      </Label>
      <div>
        <Button disabled={pending} type="submit">
          {pending ? "Creating site…" : "Create site from template"}
        </Button>
      </div>
    </form>
  );
}
