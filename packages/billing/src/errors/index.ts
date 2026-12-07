import { type BillingErrorCode, billingMessages } from "../constants/messages";

export class BillingActionError extends Error {
  readonly code: BillingErrorCode;

  constructor(code: BillingErrorCode) {
    super(billingMessages[code]);
    this.code = code;
  }
}
