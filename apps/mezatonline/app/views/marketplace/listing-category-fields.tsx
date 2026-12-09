"use client";

import { useId, useState } from "react";

import {
  eligibleSubcategories,
  getListingSubcategory,
  listingCategories,
} from "@shared/mezatonline-lib/services/listing-policy";

import type { Messages } from "@mezatonline/i18n";

import { Label } from "../../components/label";
import {
  NativeSelect,
  NativeSelectOptGroup,
  NativeSelectOption,
} from "../../components/native-select";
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
        <NativeSelect
          id={`${id}-category`}
          name="category"
          onChange={(event) => setSelection({ category: event.target.value, subcategory: "" })}
          required={required}
          value={selection.category}
        >
          <NativeSelectOption disabled={required} value="">
            {required ? labels.chooseCategory : messages.catalog.allCategories}
          </NativeSelectOption>
          {listingCategories.map((item) => (
            <NativeSelectOption key={item} value={item}>
              {messages.listingPolicy.categories[item]}
            </NativeSelectOption>
          ))}
        </NativeSelect>
      </div>
      <div className="grid gap-2">
        <Label htmlFor={`${id}-subcategory`}>{labels.subcategory}</Label>
        <NativeSelect
          aria-describedby={showReview ? reviewId : undefined}
          disabled={required && !selection.category}
          id={`${id}-subcategory`}
          name="subcategory"
          onChange={(event) => {
            const child = getListingSubcategory(event.target.value);
            setSelection({
              category: child?.category ?? selection.category,
              subcategory: child?.id ?? "",
            });
          }}
          required={required}
          value={selection.subcategory}
        >
          <NativeSelectOption disabled={required} value="">
            {required ? labels.chooseSubcategory : messages.catalog.allSubcategories}
          </NativeSelectOption>
          {availableCategories.map((parent) => (
            <NativeSelectOptGroup key={parent} label={messages.listingPolicy.categories[parent]}>
              {eligibleSubcategories
                .filter((item) => item.category === parent)
                .map((item) => (
                  <NativeSelectOption key={item.id} value={item.id}>
                    {messages.listingPolicy.subcategories[item.id]}
                  </NativeSelectOption>
                ))}
            </NativeSelectOptGroup>
          ))}
        </NativeSelect>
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
