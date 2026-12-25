import { ZodError, z } from "zod";

import {
  createPortfolioAccessServer,
  type PortfolioAccessConfiguration,
} from "../../../db/portfolio-access";
import { readPortfolioAccessStatus } from "../../profile/published-profile";
import { passwordRecordSchema } from "./access";
import { accessAttemptBucket, verifyPortfolioPassword } from "./password";

/** Bounded password verification and attempt limits */
export const portfolioUnlockInputSchema = z
  .object({ password: z.string().min(1).max(128) })
  .strict();

export type PortfolioUnlockInput = z.output<typeof portfolioUnlockInputSchema>;

export type PortfolioUnlockResult =
  | { ok: true; id: string; version: string; secret: string }
  | { ok: false; status: 400 | 403 | 413 | 429 | 503; error: string; retryAfter?: number };

const denied: PortfolioUnlockResult = {
  error: "Could not unlock this portfolio.",
  ok: false,
  status: 403,
};

/**
 * Checks one password for one protected portfolio. On success it returns the grant material;
 * the caller (a server action) sets the HttpOnly cookie. Nothing here reads request headers.
 */
export async function unlockPortfolio({
  address,
  portfolioAccessConfiguration,
  raw,
  username,
}: {
  /** Best-effort visitor address for the per-visitor bucket; the database also has a global ceiling. */
  address: string;
  portfolioAccessConfiguration: () => PortfolioAccessConfiguration;
  raw: string;
  username: string;
}): Promise<PortfolioUnlockResult> {
  try {
    if (new TextEncoder().encode(raw).length > 1024)
      return { error: "Request too large.", ok: false, status: 413 };
    const { password } = portfolioUnlockInputSchema.parse(JSON.parse(raw));
    const gate = await readPortfolioAccessStatus(username);
    if (!gate) return denied;
    const { client, secret } = createPortfolioAccessServer(portfolioAccessConfiguration());
    const reserved = await client.rpc("reserve_portfolio_access_attempt", {
      request_bucket: accessAttemptBucket(gate.id, address, secret),
    });
    if (reserved.error) throw new Error("storage");
    if (reserved.data !== true)
      return {
        error: "Too many attempts. Try again later.",
        ok: false,
        retryAfter: 300,
        status: 429,
      };
    const record = await client.rpc("portfolio_password_record", { profile_id: gate.id });
    if (record.error) throw new Error("storage");
    if (!record.data) return denied;
    const parsed = passwordRecordSchema.safeParse(record.data);
    if (!parsed.success) throw new Error("storage");
    const credential = parsed.data;
    if (!(await verifyPortfolioPassword(password, credential.password_digest))) return denied;
    return { id: gate.id, ok: true, secret, version: credential.access_version };
  } catch (error) {
    if (error instanceof SyntaxError || error instanceof ZodError)
      return { error: "Invalid password request.", ok: false, status: 400 };
    return { error: "Portfolio access is temporarily unavailable.", ok: false, status: 503 };
  }
}
