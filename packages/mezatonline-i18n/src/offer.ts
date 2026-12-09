import type { OfferState } from "@shared/mezatonline-lib/services/auction";
import { formatMoney } from "@shared/utils/format";

import type { Locale } from "./locale";
import { createTranslator } from "./translate";

export function localizeOfferState(state: OfferState, locale: Locale): OfferState {
  if (state.status === "idle") return state;
  const t = createTranslator(locale);

  if (state.status === "success" && state.outcome) {
    const amount = formatMoney(state.outcome.amountKurus, locale);
    const message =
      state.outcome.kind === "bid"
        ? t("offers.successBid", { amount })
        : t("offers.successBuyNow", { amount });
    return { ...state, message };
  }

  if (state.status === "error") {
    const code = state.code ?? "unknown";
    const known = t(`offers.errors.${code}`);
    const message = known === `offers.errors.${code}` ? t("offers.errors.unknown") : known;
    return { ...state, message };
  }

  return state;
}
