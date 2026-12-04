"use client";

import { useState } from "react";

import { Input as LibraryInput } from "@shared/ui/input";
import { Label as LibraryLabel } from "@shared/ui/label";
import { StudioButton } from "@shared/ui/studio-button";

export function TransferPortfolio({
  onTransferred,
  revision,
  transferAction,
}: {
  onTransferred: () => void;
  revision: number;
  transferAction: (body: string) => Promise<{ ok: true } | { error: string }>;
}) {
  const [email, setEmail] = useState("");
  const [error, showError] = useState("");
  const [busy, setBusy] = useState(false);
  async function transfer(event: React.FormEvent) {
    event.preventDefault();
    if (
      !window.confirm(
        `Transfer this portfolio to ${email}? You will lose management access. Save or discard your editor changes first.`,
      )
    )
      return;
    setBusy(true);
    showError("");
    try {
      const body = JSON.stringify({ email, revision });
      const result = await transferAction(body);
      if ("error" in result) throw new Error(result.error);
      onTransferred();
    } catch (reason) {
      showError(reason instanceof Error ? reason.message : "Could not transfer.");
      setBusy(false);
    }
  }
  return (
    <section className="editor-card mb-[18px] rounded-[14px] border border-border bg-card p-7 max-[767px]:p-[18px]">
      <h2>Transfer to the owner</h2>
      <p>
        Ask the owner to sign in with Google first. Their account must have no portfolio or only an
        untouched starter. Edited work is never replaced. Save or discard your editor changes before
        transferring.
      </p>
      <form
        className="mt-6 grid min-w-0 gap-4 border-0 p-0 [&_input]:max-w-full [&_select]:max-w-full"
        onSubmit={transfer}
      >
        <LibraryLabel
          className="editor-field flex min-w-0 flex-col gap-[9px] text-xs text-muted-foreground [&_small]:text-[10px] [&_small]:leading-normal [&_small]:opacity-80"
          unstyled
        >
          Owner account email
          <LibraryInput
            disabled={busy}
            onChange={(event) => setEmail(event.target.value)}
            required
            type="email"
            unstyled
            value={email}
          />
        </LibraryLabel>
        <StudioButton disabled={busy} type="submit" variant="subtle">
          {busy ? "Transferring…" : "Transfer portfolio"}
        </StudioButton>
      </form>
      {error && (
        <p
          className="editor-alert mb-6 rounded-[10px] border border-border px-5 py-4 text-xs leading-[1.8] whitespace-pre-line text-destructive [&_button]:mt-2.5 [&_button]:underline"
          role="alert"
        >
          {error}
        </p>
      )}
    </section>
  );
}
