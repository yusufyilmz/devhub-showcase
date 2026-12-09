import type { MarketplaceSaveKind } from "@shared/mezatonline-lib/repositories/marketplace-saves";
import { Input } from "@shared/ui/input";
import { Bell, BellOff, Heart, HeartOff, UserMinus, UserPlus } from "lucide-react";

import type { Locale } from "@mezatonline/i18n";

import { Button } from "../../components/button";
import { DecorativeIcon } from "../../components/decorative-icon";

const saveIcons = {
  auction: { add: Heart, remove: HeartOff },
  item: { add: Heart, remove: HeartOff },
  seller: { add: UserPlus, remove: UserMinus },
  watch: { add: Bell, remove: BellOff },
};

export type MarketplaceSaveAction = (form: FormData) => Promise<void>;

export function MarketplaceSaveForm({
  action,
  enabled,
  fromProfile = false,
  kind,
  label,
  locale,
  lot,
  target,
}: {
  action: MarketplaceSaveAction;
  enabled: boolean;
  fromProfile?: boolean;
  kind: MarketplaceSaveKind;
  label: string;
  locale: Locale;
  lot: string;
  target: string;
}) {
  return (
    <form action={action}>
      <Input name="locale" type="hidden" unstyled value={locale} />
      <Input name="lot" type="hidden" unstyled value={lot} />
      <Input name="kind" type="hidden" unstyled value={kind} />
      <Input name="target" type="hidden" unstyled value={target} />
      <Input name="enabled" type="hidden" unstyled value={String(enabled)} />
      <Input name="fromProfile" type="hidden" unstyled value={String(fromProfile)} />
      <Button className="min-h-11 whitespace-normal" type="submit" variant="outline">
        <DecorativeIcon icon={saveIcons[kind][enabled ? "add" : "remove"]} />
        {label}
      </Button>
    </form>
  );
}
