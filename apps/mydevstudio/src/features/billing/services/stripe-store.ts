import { BillingActionError } from "@mydevstudio/services/billing";
import {
  type BillingServiceSettings,
  billingServiceClient,
} from "@mydevstudio/services/billing/server";
import type { BillingStore } from "@mydevstudio/services/billing/stripe";

type CheckoutUpdate =
  | { customer_id: string }
  | { checkout_id: string }
  | { checkout_id: null; checkout_key: string };

export function createStripeStore(
  settings: BillingServiceSettings,
  limits: { chat: number; editor: number },
): BillingStore {
  const db = billingServiceClient(settings);
  async function save(account: string, lease: string, update: CheckoutUpdate) {
    const { error } = await db
      .from("billing_customers")
      .update(update)
      .eq("account_id", account)
      .eq("lease", lease)
      .select("account_id")
      .single();
    if (error) throw new BillingActionError("unavailable");
  }

  return {
    async accountFor(customer) {
      const { data, error } = await db
        .from("billing_customers")
        .select("account_id")
        .eq("customer_id", customer)
        .maybeSingle();
      if (error) throw new BillingActionError("unavailable");
      return data?.account_id ?? null;
    },
    async checkoutRecord(account) {
      const { data, error } = await db
        .from("billing_customers")
        .select("customer_id,checkout_id,checkout_key")
        .eq("account_id", account)
        .single();
      if (error) throw new BillingActionError("unavailable");
      return {
        checkoutId: data.checkout_id,
        checkoutKey: data.checkout_key,
        customerId: data.customer_id,
      };
    },
    async claim(account, lease) {
      const { data, error } = await db.rpc("claim_billing", { p_account: account, p_lease: lease });
      if (error) throw new BillingActionError("unavailable");
      return data === true;
    },
    async commit(account, lease, eventId, state) {
      const active = state.status === "active" || state.status === "trialing";
      const { error, data } = await db.rpc("commit_billing", {
        p_account: account,
        p_event: eventId,
        p_lease: lease,
        p_state: { ...state, chat: active ? limits.chat : 0, editor: active ? limits.editor : 0 },
      });
      if (error || data !== true) throw new BillingActionError("unavailable");
    },
    async customerFor(account) {
      const { data, error } = await db
        .from("billing_customers")
        .select("customer_id")
        .eq("account_id", account)
        .maybeSingle();
      if (error) throw new BillingActionError("unavailable");
      return data?.customer_id ?? null;
    },
    async release(account, lease) {
      await db
        .from("billing_customers")
        .update({ lease: null, lease_until: null })
        .eq("account_id", account)
        .eq("lease", lease);
    },
    rotateCheckoutKey: (account, lease, key) =>
      save(account, lease, { checkout_id: null, checkout_key: key }),
    saveCheckout: (account, lease, id) => save(account, lease, { checkout_id: id }),
    saveCustomer: (account, lease, customer) => save(account, lease, { customer_id: customer }),
  };
}
