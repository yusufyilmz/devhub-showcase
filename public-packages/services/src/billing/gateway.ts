import { BillingActionError } from "./errors.ts";
import {
  createStripe,
  ExistingSubscriptionError,
  StripeBilling,
  type StripeBillingSettings,
  type SubscriptionState,
  stripeConfiguration,
} from "./stripe-billing.ts";

/** Persist checkout writes only when both the account and lease still match. */
export interface BillingStore {
  accountFor(customer: string): Promise<string | null>;
  checkoutRecord(account: string): Promise<{
    customerId: string | null;
    checkoutId: string | null;
    checkoutKey: string;
  }>;
  claim(account: string, lease: string): Promise<boolean>;
  commit(account: string, lease: string, eventId: string, state: SubscriptionState): Promise<void>;
  customerFor(account: string): Promise<string | null>;
  release(account: string, lease: string): Promise<void>;
  rotateCheckoutKey(account: string, lease: string, key: string): Promise<void>;
  saveCheckout(account: string, lease: string, checkoutId: string): Promise<void>;
  saveCustomer(account: string, lease: string, customer: string): Promise<void>;
}

export type GatewaySettings = StripeBillingSettings & { createStore: () => BillingStore };

export function billingGateway(settings: GatewaySettings) {
  try {
    const config = stripeConfiguration(settings);
    const store = settings.createStore();
    const stripe = createStripe(config);
    return { config, service: new StripeBilling(stripe, config), store, stripe };
  } catch {
    throw new BillingActionError("not_configured");
  }
}

export async function withBillingLease<T>(
  gateway: ReturnType<typeof billingGateway>,
  account: string,
  action: (gateway: ReturnType<typeof billingGateway>, lease: string) => Promise<T>,
) {
  const lease = crypto.randomUUID();
  if (!(await gateway.store.claim(account, lease))) throw new BillingActionError("busy");
  try {
    return await action(gateway, lease);
  } finally {
    await gateway.store.release(account, lease);
  }
}

export async function checkout(account: string, settings: GatewaySettings) {
  const gateway = billingGateway(settings);
  return withBillingLease(gateway, account, async ({ store, stripe, service }, lease) => {
    const record = await store.checkoutRecord(account);
    const customer = record.customerId || (await service.customer(account));
    await store.saveCustomer(account, lease, customer);
    let checkoutKey = record.checkoutKey;
    if (record.checkoutId) {
      const previous = await stripe.checkout.sessions.retrieve(record.checkoutId);
      if (previous.status === "open" && previous.url) return previous.url;
      checkoutKey = crypto.randomUUID();
      await store.rotateCheckoutKey(account, lease, checkoutKey);
    }
    const session = await service
      .checkout(customer, `checkout-${account}-${checkoutKey}`)
      .catch((error: unknown) => {
        if (error instanceof ExistingSubscriptionError)
          throw new BillingActionError("existing_subscription");
        throw error;
      });

    await store.saveCheckout(account, lease, session.id);
    return session.url;
  });
}

export async function portal(account: string, settings: GatewaySettings) {
  const gateway = billingGateway(settings);
  return withBillingLease(gateway, account, async ({ store, service }) => {
    const customer = await store.customerFor(account);
    if (!customer) throw new BillingActionError("no_subscription");
    return service.portal(customer);
  });
}

export async function synchronize(
  gateway: ReturnType<typeof billingGateway>,
  customer: string,
  eventId: string,
) {
  const account = await gateway.store.accountFor(customer);
  if (!account) return;
  await withBillingLease(gateway, account, async ({ store, service }, lease) => {
    const state = await service.state(customer);
    await store.commit(account, lease, eventId, state);
  });
}
