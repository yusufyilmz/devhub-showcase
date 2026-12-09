"use client";

import { type FormEvent, type ReactNode, useState } from "react";

import type { AuctionSubmission } from "@shared/mezatonline-lib/repositories/auctions";
import { parseAuctionTerms } from "@shared/mezatonline-lib/services/auction";
import { Input as SharedInput } from "@shared/ui/input";

import type { Locale, Messages } from "@mezatonline/i18n";

import { Banner } from "../../components/banner";
import { Button } from "../../components/button";
import { Input } from "../../components/input";
import { Label } from "../../components/label";
import { NativeSelect, NativeSelectOption } from "../../components/native-select";

type Labels = Messages["auctionSubmissions"];
type Action = (form: FormData) => Promise<void>;
type Item = { id: string; title: string };

const stageClassName =
  "grid min-w-0 gap-3 rounded-xl border bg-secondary/25 px-4 pb-4 [&_[data-slot=native-select-wrapper]]:w-full";

function lira(amount?: number | null) {
  return amount == null ? "" : (amount / 100).toFixed(2);
}

function Stage({ legend, children }: { legend: string; children: ReactNode }) {
  return (
    <fieldset className={stageClassName}>
      <legend className="mb-2 px-2 text-sm font-medium">{legend}</legend>
      {children}
    </fieldset>
  );
}

export function SubmissionForm({
  itemId,
  items,
  labels,
  locale,
  requestId,
  saveSubmission,
  selected,
}: {
  itemId?: string;
  items: Item[];
  labels: Labels;
  locale: Locale;
  requestId: string;
  saveSubmission: Action;
  selected?: AuctionSubmission;
}) {
  const [invalid, setInvalid] = useState(false);
  if (!items.length && !selected)
    return <p className="text-muted-foreground">{labels.noEligibleItems}</p>;

  function onSubmit(event: FormEvent<HTMLFormElement>) {
    const terms = parseAuctionTerms(new FormData(event.currentTarget));
    setInvalid(terms === null);
    if (!terms) event.preventDefault();
  }

  return (
    <form action={saveSubmission} className="grid max-w-2xl gap-4" onSubmit={onSubmit}>
      <SharedInput name="locale" type="hidden" unstyled value={locale} />
      <SharedInput name="id" type="hidden" unstyled value={requestId} />
      <Stage legend={labels.stageInventory}>
        <div className="grid gap-2">
          <Label htmlFor="auction-item">{labels.item}</Label>
          {selected ? (
            <>
              <Input className="min-h-11" disabled id="auction-item" value={selected.title} />
              <SharedInput name="itemId" type="hidden" unstyled value={selected.item_id} />
            </>
          ) : (
            <NativeSelect
              className="min-h-11"
              defaultValue={itemId ?? ""}
              id="auction-item"
              name="itemId"
              required
            >
              <NativeSelectOption disabled value="">
                {labels.chooseItem}
              </NativeSelectOption>
              {items.map((item) => (
                <NativeSelectOption key={item.id} value={item.id}>
                  {item.title}
                </NativeSelectOption>
              ))}
            </NativeSelect>
          )}
        </div>
      </Stage>
      <Stage legend={labels.stageSchedule}>
        <p className="text-sm text-muted-foreground" id="auction-timezone">
          {labels.timezoneNote}
        </p>
        <div className="grid gap-4 sm:grid-cols-2">
          <div className="grid gap-2">
            <Label htmlFor="auction-starts">{labels.starts}</Label>
            <Input
              aria-describedby="auction-timezone"
              className="min-h-11"
              defaultValue={selected?.starts ?? ""}
              id="auction-starts"
              name="starts"
              required
              type="datetime-local"
            />
          </div>
          <div className="grid gap-2">
            <Label htmlFor="auction-ends">{labels.ends}</Label>
            <Input
              aria-describedby="auction-timezone"
              className="min-h-11"
              defaultValue={selected?.ends ?? ""}
              id="auction-ends"
              name="ends"
              required
              type="datetime-local"
            />
          </div>
        </div>
      </Stage>
      <Stage legend={labels.stagePricing}>
        <p className="text-sm text-muted-foreground">{labels.amountNote}</p>
        <div className="grid gap-4 sm:grid-cols-2">
          <div className="grid gap-2">
            <Label htmlFor="auction-opening">{labels.opening}</Label>
            <Input
              className="min-h-11 tabular-nums"
              defaultValue={lira(selected?.opening)}
              id="auction-opening"
              inputMode="decimal"
              min={0.01}
              name="opening"
              required
              step={0.01}
              type="number"
            />
          </div>
          <div className="grid gap-2">
            <Label htmlFor="auction-increment">{labels.increment}</Label>
            <Input
              className="min-h-11 tabular-nums"
              defaultValue={lira(selected?.increment)}
              id="auction-increment"
              inputMode="decimal"
              min={0.01}
              name="increment"
              required
              step={0.01}
              type="number"
            />
          </div>
        </div>
      </Stage>
      <Stage legend={labels.stageReserve}>
        <p className="text-sm text-muted-foreground">{labels.reserveRules}</p>
        <div className="grid gap-4 sm:grid-cols-2">
          <div className="grid gap-2">
            <Label htmlFor="auction-reserve">{labels.reserve}</Label>
            <Input
              className="min-h-11 tabular-nums"
              defaultValue={lira(selected?.reserve)}
              id="auction-reserve"
              inputMode="decimal"
              min={0.01}
              name="reserve"
              step={0.01}
              type="number"
            />
          </div>
          <div className="grid gap-2">
            <Label htmlFor="auction-buyNow">{labels.buyNow}</Label>
            <Input
              className="min-h-11 tabular-nums"
              defaultValue={lira(selected?.buy_now)}
              id="auction-buyNow"
              inputMode="decimal"
              min={0.01}
              name="buyNow"
              step={0.01}
              type="number"
            />
          </div>
        </div>
      </Stage>
      <Stage legend={labels.stageFees}>
        <p className="text-sm text-muted-foreground">{labels.feesNote}</p>
      </Stage>
      {invalid && (
        <Banner live="assertive" role="alert" variant="destructive">
          {labels.invalidTerms}
        </Banner>
      )}
      <div className="grid gap-2 sm:flex sm:flex-wrap">
        <Button
          className="min-h-11 sm:w-auto"
          name="operation"
          type="submit"
          value="draft"
          variant="outline"
        >
          {labels.saveDraft}
        </Button>
        <Button className="min-h-11 sm:w-auto" name="operation" type="submit" value="submit">
          {labels.submit}
        </Button>
      </div>
    </form>
  );
}
