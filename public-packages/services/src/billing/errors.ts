import { type BillingErrorCode, billingMessages } from "./messages.ts";

/** Plan periods, usage reservations, safe payment destinations and pricing validation */
export class BillingActionError extends Error {
  readonly code: BillingErrorCode;

  constructor(code: BillingErrorCode) {
    super(billingMessages[code]);
    this.code = code;
  }
}
