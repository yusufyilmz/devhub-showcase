"use client";

import { useId, useState } from "react";

import {
  eligibleSubcategories,
  getListingSubcategory,
  listingCategories,
} from "@shared/mezatonline-lib/services/listing-policy";

import type { Messages } from "@mezatonline/i18n";

import { Label } from "../../components/label";
import { SelectField, SelectOption, SelectOptionGroup } from "../../components/select-field";
import { ListingReviewBadge } from "./listing-review-badge";

export function ListingCategoryFields({
  category,
  subcategory,
  messages,
  required = false,
  showReview = false,
}: {
  category: string;
  subcategory: string;
  messages: Messages;
  required?: boolean;
  showReview?: boolean;
}) {
  const id = useId();
  const [selection, setSelection] = useState({ category, subcategory });
  const labels = messages.sellerItems;
  const availableCategories = listingCategories.filter((parent) =>
    selection.category ? parent === selection.category : !required,
  );
  const review = getListingSubcategory(selection.subcategory)?.review;
  const reviewId = `${id}-review`;

  return (
    <>
      <div className="grid gap-2">
        <Label htmlFor={`${id}-category`}>{labels.category}</Label>
        <SelectField
          emptyLabel={required ? undefined : messages.catalog.allCategories}
          id={`${id}-category`}
          name="category"
          onValueChange={(next) => setSelection({ category: next, subcategory: "" })}
          placeholder={labels.chooseCategory}
          required={required}
          value={selection.category}
        >
          {listingCategories.map((item) => (
            <SelectOption key={item} value={item}>
              {messages.listingPolicy.categories[item]}
            </SelectOption>
          ))}
        </SelectField>
      </div>
      <div className="grid gap-2">
        <Label htmlFor={`${id}-subcategory`}>{labels.subcategory}</Label>
        <SelectField
          aria-describedby={showReview ? reviewId : undefined}
          disabled={required && !selection.category}
          emptyLabel={required ? undefined : messages.catalog.allSubcategories}
          id={`${id}-subcategory`}
          name="subcategory"
          onValueChange={(next) => {
            const child = getListingSubcategory(next);
            setSelection({
              category: child?.category ?? selection.category,
              subcategory: child?.id ?? "",
            });
          }}
          placeholder={labels.chooseSubcategory}
          required={required}
          value={selection.subcategory}
        >
          {availableCategories.map((parent) => (
            <SelectOptionGroup key={parent} label={messages.listingPolicy.categories[parent]}>
              {eligibleSubcategories
                .filter((item) => item.category === parent)
                .map((item) => (
                  <SelectOption key={item.id} value={item.id}>
                    {messages.listingPolicy.subcategories[item.id]}
                  </SelectOption>
                ))}
            </SelectOptionGroup>
          ))}
        </SelectField>
      </div>
      {showReview && (
        <div
          aria-live="polite"
          className="text-sm text-muted-foreground sm:col-span-2"
          id={reviewId}
        >
          {review ? (
            <ListingReviewBadge labels={messages.listingPolicy.review} review={review} />
          ) : (
            labels.reviewHint
          )}
        </div>
      )}
    </>
  );
}
