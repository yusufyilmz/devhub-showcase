"use client";

import { useActionState } from "react";

import type { CatalogItemFields } from "@shared/mezatonline-lib/repositories/catalog-items";
import { getListingSubcategory } from "@shared/mezatonline-lib/services/listing-policy";
import { Input as SharedInput } from "@shared/ui/input";
import { Save } from "lucide-react";

import type { Locale, Messages } from "@mezatonline/i18n";

import { Banner } from "../../components/banner";
import { Button } from "../../components/button";
import { DecorativeIcon } from "../../components/decorative-icon";
import { Input } from "../../components/input";
import { Label } from "../../components/label";
import { Textarea } from "../../components/textarea";
import { ListingCategoryFields } from "../marketplace/listing-category-fields";
import type { FormAction, ItemSaveState } from "../types/form-actions";

export function ItemForm({
  itemId,
  locale,
  lot,
  messages,
  item,
  saveItem,
}: {
  itemId: string;
  locale: Locale;
  lot: string;
  messages: Messages;
  item: CatalogItemFields | null;
  saveItem: FormAction<ItemSaveState>;
}) {
  const [state, submit, pending] = useActionState<ItemSaveState, FormData>(saveItem, { error: "" });
  const fields = state.fields ?? item;
  const subcategory = getListingSubcategory(fields?.subcategory);
  const labels = messages.sellerItems;
  return (
    <form action={submit} aria-busy={pending} className="grid max-w-[40rem] gap-5">
      <SharedInput name="locale" type="hidden" unstyled value={locale} />
      <SharedInput name="lot" type="hidden" unstyled value={lot} />
      <SharedInput name="itemId" type="hidden" unstyled value={itemId} />
      <SharedInput name="editing" type="hidden" unstyled value={String(!!item)} />
      <section aria-labelledby="item-details-heading" className="grid gap-4">
        <h3 className="flex items-center gap-3 font-display text-xl" id="item-details-heading">
          <span className="inline-flex size-8 items-center justify-center rounded-full border text-sm font-medium">
            1
          </span>
          {labels.sections.details}
        </h3>
        <div className="grid gap-2">
          <Label htmlFor="item-title">{labels.itemTitle}</Label>
          <Input
            defaultValue={fields?.title ?? ""}
            id="item-title"
            maxLength={120}
            name="title"
            required
          />
        </div>
        <div className="grid gap-2">
          <Label htmlFor="item-description">{labels.description}</Label>
          <Textarea
            defaultValue={fields?.description ?? ""}
            id="item-description"
            maxLength={3000}
            name="description"
          />
        </div>
      </section>
      <section aria-labelledby="item-classification-heading" className="grid gap-4">
        <h3
          className="flex items-center gap-3 font-display text-xl"
          id="item-classification-heading"
        >
          <span className="inline-flex size-8 items-center justify-center rounded-full border text-sm font-medium">
            2
          </span>
          {labels.sections.classification}
        </h3>
        <div className="grid min-w-0 gap-3 rounded-xl border bg-secondary/25 px-4 py-4 [&_[data-slot=native-select-wrapper]]:w-full">
          <div className="grid gap-3 sm:grid-cols-2">
            <ListingCategoryFields
              category={subcategory?.category ?? ""}
              messages={messages}
              required
              showReview
              subcategory={subcategory?.id ?? ""}
            />
          </div>
        </div>
      </section>
      {state.error && (
        <Banner live="assertive" role="alert" variant="destructive">
          {state.error}
        </Banner>
      )}
      <Button className="min-h-11 justify-self-start" disabled={pending} type="submit">
        <DecorativeIcon icon={Save} />
        {pending ? labels.saving : labels.save}
      </Button>
    </form>
  );
}
