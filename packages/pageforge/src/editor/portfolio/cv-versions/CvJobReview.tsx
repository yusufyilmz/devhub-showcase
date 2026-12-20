"use client";
import { useState } from "react";

import { suggestCvEvidence, tailorCvVariant } from "@internal/types";
import { CvJobReview as Review } from "@mydevstudio/ui/portfolio";

import { JobInterviewPrep } from "./JobInterviewPrep";
import type { CvJobReviewProps } from "./types";
export function CvJobReview({
  variant,
  onCreate,
  disabled,
  requestInterviewPrep,
}: CvJobReviewProps) {
  const [job, setJob] = useState("");
  const [review, setReview] = useState<ReturnType<typeof suggestCvEvidence> | null>(null);
  const [selected, setSelected] = useState<string[]>([]);
  const choices = review?.filter((item) => selected.includes(`${item.field}:${item.id}`)) ?? [];
  return (
    <Review
      disabled={disabled}
      job={job}
      onCreate={() => onCreate(tailorCvVariant(variant, choices))}
      onJobChange={(value) => {
        setJob(value);
        setReview(null);
        setSelected([]);
      }}
      onReview={() => {
        setReview(suggestCvEvidence(variant.profile, job));
        setSelected([]);
      }}
      onSelect={setSelected}
      review={review?.map(({ field, id, title, matched }) => ({
        key: `${field}:${id}`,
        matched,
        title,
      }))}
      selected={selected}
    >
      {requestInterviewPrep && choices.length > 0 && (
        <JobInterviewPrep
          choices={choices}
          job={job}
          key={selected.join("|")}
          profile={variant.profile}
          request={requestInterviewPrep}
        />
      )}
    </Review>
  );
}
