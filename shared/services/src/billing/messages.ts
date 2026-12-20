export const billingMessages = {
  busy: "Another billing update is in progress. Try again shortly.",
  existing_subscription: "This account already has a subscription.",
  no_subscription: "This account has no billing profile.",
  not_configured: "Billing setup is incomplete.",
  sign_in_required: "Sign in again to manage billing.",
  unavailable: "Billing is temporarily unavailable.",
};
export type BillingErrorCode = keyof typeof billingMessages;

export function billingErrorMessage(
  code: unknown,
  messages: Record<BillingErrorCode, string> = billingMessages,
) {
  return typeof code === "string" && Object.hasOwn(billingMessages, code)
    ? messages[code as BillingErrorCode]
    : messages.unavailable;
}
