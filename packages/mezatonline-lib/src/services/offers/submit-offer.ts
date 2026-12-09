import { placeAuctionOffer } from "../../repositories/auctions";
import type { OfferState } from "../auction/types";
import { offerErrors } from "./errors";
import type { parseOffer } from "./parse-offer";

export async function submitOffer(
  client: Parameters<typeof placeAuctionOffer>[0],
  offer: NonNullable<ReturnType<typeof parseOffer>>,
): Promise<OfferState> {
  const { data, error } = await placeAuctionOffer(client, offer);
  const code: unknown = error ? error.message : data?.errorCode;
  if (typeof code === "string" && Object.hasOwn(offerErrors, code)) {
    return {
      code,
      message: "",
      ...(code === "rate_limited" ? { retryable: true } : {}),
      status: "error",
    };
  }
  if (error || data?.amountKurus !== offer.amount || data.kind !== offer.kind) {
    return { code: "unknown", message: "", retryable: true, status: "error" };
  }

  return {
    message: "",
    outcome: { amountKurus: offer.amount, kind: offer.kind },
    status: "success",
  };
}
