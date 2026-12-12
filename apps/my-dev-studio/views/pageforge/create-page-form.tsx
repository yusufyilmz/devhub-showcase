"use client";

import { useActionState } from "react";

import { getMessages, type Locale } from "@shared/i18n";
import { Button } from "@shared/ui/button";
import { Input } from "@shared/ui/input";
import { Label } from "@shared/ui/label";

type State = { title: string; error?: string };

export function CreatePageForm({
  action,
  back,
  locale,
  requestId,
  siteTitle,
}: {
  action: (previous: State, form: FormData) => Promise<State>;
  back: string;
  locale: Locale;
  requestId: string;
  siteTitle?: string;
}) {
  const [state, submit, pending] = useActionState(action, { title: "" });
  const labels = getMessages(locale).studio.create;
  const error = state.error;
  const message =
    error === "capacity" ||
    error === "duplicate" ||
    error === "invalid" ||
    error === "paused" ||
    error === "save"
      ? labels[error]
      : undefined;
  return (
    <main
      className="mx-auto grid w-full max-w-xl gap-lg px-md py-xl"
      id="admin-content"
      tabIndex={-1}
    >
      <Button className="w-fit" href={back} presentation="expressive" variant="link">
        {labels.back}
      </Button>
      <div>
        <h1 className="text-3xl font-semibold tracking-tight">{labels.create}</h1>
        <p className="text-muted-foreground">{siteTitle ?? labels.first}</p>
      </div>
      <form action={submit} className="grid gap-md rounded-xl border border-border bg-card p-lg">
        <input name="requestId" type="hidden" value={requestId} />
        <Label className="grid gap-xs">
          {labels.title}
          <Input defaultValue={state.title} maxLength={120} name="title" required />
        </Label>
        {message && <p role="alert">{message}</p>}
        <Button className="w-fit" disabled={pending} type="submit">
          {pending ? labels.creating : labels.create}
        </Button>
      </form>
    </main>
  );
}
