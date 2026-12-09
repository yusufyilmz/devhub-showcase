import type { AuctionSubmissionTerms } from "../../repositories/auctions";
import type { CatalogItem } from "../../repositories/catalog-items";
import { getListingSubcategory } from "../listing-policy/get-listing-subcategory";

const dateTime = /^\d{4}-\d{2}-\d{2}T\d{2}:\d{2}$/;

function readAmount(value: unknown) {
  if (typeof value !== "string") return undefined;
  const amount = value.trim();
  if (!amount) return null;
  if (!/^\d{1,10}(?:[.,]\d{1,2})?$/.test(amount)) return undefined;
  const [lira, kurus = ""] = amount.split(/[.,]/);
  const converted = Number(lira) * 100 + Number(kurus.padEnd(2, "0"));
  return converted > 0 && converted <= 999999999999 ? converted : undefined;
}

export function parseAuctionTerms(form: FormData): AuctionSubmissionTerms | null {
  const starts = form.get("starts");
  const ends = form.get("ends");
  const opening = readAmount(form.get("opening"));
  const increment = readAmount(form.get("increment"));
  const reserve = readAmount(form.get("reserve"));
  const buyNow = readAmount(form.get("buyNow"));
  if (
    typeof starts !== "string" ||
    typeof ends !== "string" ||
    !dateTime.test(starts) ||
    !dateTime.test(ends) ||
    starts >= ends ||
    !opening ||
    !increment ||
    reserve === undefined ||
    buyNow === undefined ||
    (reserve !== null && reserve < opening) ||
    (buyNow !== null && (buyNow <= opening || buyNow < (reserve ?? opening)))
  )
    return null;
  return { buyNow, ends, increment, opening, reserve, starts };
}

export function canSubmitCatalogItem(
  item: Pick<CatalogItem, "inventory_visibility" | "status" | "subcategory">,
) {
  return (
    item.inventory_visibility !== "archived" &&
    (item.status === "approved" ||
      (item.status === "draft" && getListingSubcategory(item.subcategory)?.review === "standard"))
  );
}
