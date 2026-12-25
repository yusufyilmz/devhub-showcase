import {
  AuthAccessError,
  type AuthClient,
  requireConfirmedUser,
  sameOrigin,
} from "../auth/index.ts";
import { BillingActionError } from "./errors.ts";
import { type BillingErrorCode, billingMessages } from "./messages.ts";

/** Same-origin, confirmed-account billing requests with a required attempt check */
export async function billingPost(
  request: Request,
  action: (account: string) => Promise<string>,
  createClient: () => Promise<AuthClient>,
  allowSession: (account: string) => Promise<boolean>,
  messages: Record<BillingErrorCode, string> = billingMessages,
) {
  const headers = { "Cache-Control": "private, no-store" };
  if (!sameOrigin(request))
    return Response.json({ error: "Invalid origin." }, { headers, status: 403 });
  try {
    const user = await requireConfirmedUser(await createClient());
    if (!(await allowSession(user.id)))
      return Response.json({ code: "busy", error: messages.busy }, { headers, status: 429 });
    const url = await action(user.id);
    return Response.json({ url }, { headers });
  } catch (error) {
    const code =
      error instanceof AuthAccessError
        ? "sign_in_required"
        : error instanceof BillingActionError
          ? error.code
          : "unavailable";
    return Response.json(
      { code, error: messages[code] },
      { headers, status: error instanceof AuthAccessError ? 403 : 503 },
    );
  }
}
