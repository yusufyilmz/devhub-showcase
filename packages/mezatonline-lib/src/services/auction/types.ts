export type OfferKind = "bid" | "buy_now";

export type OfferState = {
  status: "idle" | "error" | "success";
  message: string;
  code?: string;
  outcome?: { kind: OfferKind; amountKurus: number };
  retryable?: boolean;
};

export type Auction = {
  id: string;
  title: string;
  description: string;
  startsAt: string;
  endsAt: string;
  serverTime: string;
  state: "scheduled" | "open" | "closing" | "sold" | "unsold";
  openingKurus: number;
  incrementKurus: number;
  topKurus: number | null;
  minimumKurus: number;
  buyNowKurus: number | null;
  bidCount: number;
  bids: { amountKurus: number; placedAt: string }[];
  listing?: {
    category: string;
    imageOrder?: string[];
    photoFolder?: string | null;
    sellerName: string;
    sellerUsername?: string | null;
  } | null;
  closeReason: OfferKind | null;
  saleKurus: number | null;
  order?: { amountKurus: number; reason: OfferKind };
};
