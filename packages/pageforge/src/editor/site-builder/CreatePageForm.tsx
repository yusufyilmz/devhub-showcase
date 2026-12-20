"use client";

import { useActionState } from "react";

import { getMessages, type Locale } from "@internal/config/i18n";
import { Button } from "@mydevstudio/ui/button";
import { TextField } from "@mydevstudio/ui/text-field";

import { sitePanel } from "./styles";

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
      <Button className="w-fit" href={back} variant="link">
        {labels.back}
      </Button>
      <div>
        <h1 className="text-3xl font-semibold tracking-tight">{labels.create}</h1>
        <p className="text-muted-foreground">{siteTitle ?? labels.first}</p>
      </div>
      <form action={submit} className={sitePanel}>
        <input name="requestId" type="hidden" value={requestId} />
        <TextField
          defaultValue={state.title}
          label={labels.title}
          maxLength={120}
          name="title"
          required
        />
        {message && <p role="alert">{message}</p>}
        <Button className="w-fit" disabled={pending} type="submit">
          {pending ? labels.creating : labels.create}
        </Button>
      </form>
    </main>
  );
}
