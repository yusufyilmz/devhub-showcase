import type { CatalogItem } from "@shared/mezatonline-lib/repositories/catalog-items";
import { getListingSubcategory } from "@shared/mezatonline-lib/services/listing-policy";
import { Input } from "@shared/ui/input";
import { Archive, Eye, EyeOff } from "lucide-react";

import type { Locale, Messages } from "@mezatonline/i18n";

import { Button } from "../../components/button";
import { DecorativeIcon } from "../../components/decorative-icon";

export function ItemVisibility({
  action,
  item,
  labels,
  legend,
  locale,
  lot,
  step = 4,
}: {
  action?: (form: FormData) => Promise<void>;
  item: Pick<CatalogItem, "id" | "inventory_visibility" | "status" | "subcategory"> | null;
  labels: Messages["inventory"];
  legend?: string;
  locale: Locale;
  lot: string;
  step?: number;
}) {
  if (!action || !item || item.status === "pending_review") return null;
  const visibility =
    item.inventory_visibility ?? (item.status === "approved" ? "public" : "private");
  const canPublish =
    item.status === "approved" ||
    (item.status === "draft" && getListingSubcategory(item.subcategory)?.review === "standard");
  return (
    <form action={action} className="grid gap-3 rounded-2xl border bg-card p-5">
      <Input name="locale" type="hidden" unstyled value={locale} />
      <Input name="lot" type="hidden" unstyled value={lot} />
      <Input name="itemId" type="hidden" unstyled value={item.id} />
      <h3 className="flex items-center gap-3 font-display text-xl" id="item-visibility-heading">
        <span className="inline-flex size-8 items-center justify-center rounded-full border text-sm font-medium">
          {step}
        </span>
        {legend ?? labels.title}
      </h3>
      <p className="text-sm text-muted-foreground">{labels[visibility]}</p>
      <div className="flex flex-wrap gap-2">
        {visibility !== "public" && visibility !== "archived" && canPublish && (
          <Button className="min-h-11" name="visibility" type="submit" value="public">
            <DecorativeIcon icon={Eye} />
            {labels.publish}
          </Button>
        )}
        {visibility !== "private" && (
          <Button
            className="min-h-11"
            name="visibility"
            type="submit"
            value="private"
            variant="outline"
          >
            <DecorativeIcon icon={EyeOff} />
            {visibility === "archived" ? labels.restore : labels.hide}
          </Button>
        )}
        {visibility !== "archived" && (
          <Button
            className="min-h-11"
            name="visibility"
            type="submit"
            value="archived"
            variant="outline"
          >
            <DecorativeIcon icon={Archive} />
            {labels.archive}
          </Button>
        )}
      </div>
    </form>
  );
}
