import { z } from "zod";

export const orderStatusSchema = z.enum([
  "awaiting_payment",
  "paid",
  "fulfillment",
  "shipped",
  "delivered",
  "completed",
  "disputed",
  "cancelled",
  "refunded",
]);

export type OrderStatus = z.infer<typeof orderStatusSchema>;

const requestId = z.uuid();
const amountMinor = z.number().int().min(1).max(999_999_999_999);

export const simulatedOrderSchema = z.object({
  amountMinor,
  requestId: requestId.nullable(),
  status: orderStatusSchema,
});

export type SimulatedOrder = z.infer<typeof simulatedOrderSchema>;

export type BillingErrorCode =
  | "invalid_amount"
  | "invalid_request"
  | "not_payable"
  | "amount_mismatch";

const messages: Record<BillingErrorCode, string> = {
  amount_mismatch: "The payment amount does not match the order.",
  invalid_amount: "Enter a whole amount in minor units.",
  invalid_request: "The payment request is invalid.",
  not_payable: "This order cannot be paid.",
};

/** Simulated payment validation, order transitions and idempotent retries */
export class BillingActionError extends Error {
  readonly code: BillingErrorCode;

  constructor(code: BillingErrorCode) {
    super(messages[code]);
    this.code = code;
  }
}

export type PaymentRequest = {
  amountMinor: number;
  requestId: string;
};

/** Pilot stand-in. A licensed marketplace provider replaces this before real money moves. */
export function simulatePayment(order: SimulatedOrder, request: PaymentRequest): SimulatedOrder {
  const current = simulatedOrderSchema.parse(order);
  if (!requestId.safeParse(request.requestId).success)
    throw new BillingActionError("invalid_request");
  if (!amountMinor.safeParse(request.amountMinor).success) {
    throw new BillingActionError("invalid_amount");
  }
  if (current.requestId === request.requestId && current.status === "paid") return current;
  if (current.status !== "awaiting_payment") throw new BillingActionError("not_payable");
  if (current.amountMinor !== request.amountMinor) throw new BillingActionError("amount_mismatch");
  return { amountMinor: current.amountMinor, requestId: request.requestId, status: "paid" };
}
