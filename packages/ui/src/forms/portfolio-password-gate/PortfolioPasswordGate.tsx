"use client";

import { PasswordGate } from "./PasswordGate";

/** The app passes its unlock server action; this package does not call the network itself. */
export type PortfolioUnlock = (
  password: string,
) => Promise<{ ok: true } | { ok: false; error: string }>;

export function PortfolioPasswordGate({
  unlock,
  username,
}: {
  unlock: PortfolioUnlock;
  username: string;
}) {
  return (
    <PasswordGate
      unlock={async (password) => {
        const result = await unlock(password);
        if (!result.ok) throw new Error(result.error);
        window.location.replace(`/${encodeURIComponent(username)}`);
      }}
    />
  );
}
