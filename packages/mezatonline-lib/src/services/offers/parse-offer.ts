import type { OfferKind } from "../auction/types";
import { uuidRegex } from "./constants";

export function parseOffer(form: FormData) {
  const target = form.get("target");
  const kind = form.get("kind");
  const request = form.get("request");
  const amount = Number(form.get("amount"));
  if (
    typeof target !== "string" ||
    typeof request !== "string" ||
    !uuidRegex.test(target) ||
    !uuidRegex.test(request) ||
    (kind !== "bid" && kind !== "buy_now") ||
    !Number.isInteger(amount) ||
    amount < 1 ||
    amount > 999999999999
  ) {
    return null;
  }

  return { amount, kind: kind as OfferKind, request, target };
}
