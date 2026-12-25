"use client";

import { PasswordGate } from "./PasswordGate";

/** The app passes its unlock server action; this package does not call the network itself. */
export type PortfolioUnlock = (
  password: string,
) => Promise<{ ok: true } | { ok: false; error: string }>;

/** Prompt for a password before opening a protected portfolio. */
export function PortfolioPasswordGate({
  unlock,
  successPath,
}: {
  unlock: PortfolioUnlock;
  successPath: string;
}) {
  return (
    <PasswordGate
      unlock={async (password) => {
        const result = await unlock(password);
        if (result.ok === false) throw new Error(result.error);
        window.location.replace(successPath);
      }}
    />
  );
}
