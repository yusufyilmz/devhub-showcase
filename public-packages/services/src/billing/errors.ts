import { type BillingErrorCode, billingMessages } from "./messages.ts";

export class BillingActionError extends Error {
  readonly code: BillingErrorCode;

  constructor(code: BillingErrorCode) {
    super(billingMessages[code]);
    this.code = code;
  }
}
