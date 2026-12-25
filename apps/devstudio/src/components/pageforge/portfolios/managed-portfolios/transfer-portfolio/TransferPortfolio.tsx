"use client";

import { type FormEvent, useState } from "react";

import { Alert } from "@mystudio/ui/alert";
import { Button } from "@mystudio/ui/button";
import { Card } from "@mystudio/ui/card";
import { TextField } from "@mystudio/ui/text-field";
import { Typography } from "@mystudio/ui/typography";

import type { TransferPortfolioProps } from "@/types/managed-portfolios/transfer-portfolio/types";

export function TransferPortfolio({
  onTransferred,
  revision,
  transferAction,
}: TransferPortfolioProps) {
  const [email, setEmail] = useState("");
  const [error, showError] = useState("");
  const [busy, setBusy] = useState(false);

  async function transfer(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (
      busy ||
      !window.confirm(
        `Transfer this portfolio to ${email}? You will lose management access. Save or discard your editor changes first.`,
      )
    )
      return;

    setBusy(true);
    showError("");
    try {
      const result = await transferAction(JSON.stringify({ email, revision }));
      if ("error" in result) throw new Error(result.error);
      onTransferred();
    } catch (reason) {
      showError(reason instanceof Error ? reason.message : "Could not transfer.");
      setBusy(false);
    }
  }

  return (
    <Card asChild layout="plain">
      <section className="grid min-w-0 gap-md p-md sm:p-lg">
        <Typography as="h2" variant="h6">
          Transfer to the owner
        </Typography>
        <Typography as="p" className="text-muted-foreground" variant="inherit">
          Ask the owner to sign in with Google first. Their account must have no portfolio or only
          an untouched starter. Edited work is never replaced. Save or discard your editor changes
          before transferring.
        </Typography>
        <form className="grid min-w-0 justify-items-start gap-md" onSubmit={transfer}>
          <TextField
            autoComplete="email"
            disabled={busy}
            label="Owner account email"
            onChange={(event) => setEmail(event.currentTarget.value)}
            required
            type="email"
            value={email}
          />
          <Button disabled={busy} type="submit" variant="subtle">
            {busy ? "Transferring…" : "Transfer portfolio"}
          </Button>
        </form>
        {error && (
          <Alert
            className="editor-alert whitespace-pre-line"
            description={error}
            title="Transfer failed"
            variant="destructive"
          />
        )}
      </section>
    </Card>
  );
}
