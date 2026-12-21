import { billingGateway, synchronize } from "@mydevstudio/services/billing/stripe";
import { readBoundedBody } from "@mydevstudio/services/http";

import { gatewaySettings } from "@/features/billing/services/settings";

export const runtime = "nodejs";

export async function POST(request: Request) {
  let gateway: ReturnType<typeof billingGateway>;
  try {
    gateway = billingGateway(gatewaySettings());
  } catch {
    return new Response("Billing unavailable", { status: 503 });
  }
  let event: import("@mydevstudio/services/billing/stripe").StripeEvent;
  try {
    const raw = await readBoundedBody(request, 1_000_000);
    if (!raw) return new Response("Payload too large", { status: 413 });
    event = gateway.stripe.webhooks.constructEvent(
      Buffer.from(raw),
      request.headers.get("stripe-signature") || "",
      gateway.config.webhook,
    );
  } catch {
    return new Response("Invalid signature", { status: 400 });
  }
  if (event.livemode) return new Response("Test events required", { status: 400 });
  const supported = [
    "checkout.session.completed",
    "customer.subscription.created",
    "customer.subscription.updated",
    "customer.subscription.deleted",
    "invoice.paid",
    "invoice.payment_failed",
  ];
  if (!supported.includes(event.type)) return new Response("Ignored");
  const object = event.data.object;
  const customer = "customer" in object ? object.customer : null;
  const customerId = typeof customer === "string" ? customer : customer?.id;
  if (!customerId) return new Response("Invalid customer", { status: 400 });
  try {
    await synchronize(gateway, customerId, event.id);
    return new Response("Received");
  } catch {
    return new Response("Retry billing synchronization", { status: 503 });
  }
}
