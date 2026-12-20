"use client";
import { Button } from "../../actions/button";
import { Input } from "../../forms/input";
import { Label } from "../../forms/label";
import { Textarea } from "../../forms/textarea";
import type { CvJobReviewViewProps } from "./types";
export function CvJobReview({
  job,
  onJobChange,
  disabled,
  onReview,
  review,
  selected,
  onSelect,
  onCreate,
  children,
}: CvJobReviewViewProps) {
  return (
    <section aria-label="Job-specific CV review" className="grid min-w-0 gap-s">
      <h3>Find relevant evidence for a job</h3>
      <p>
        Review keyword matches against your existing CV. A word match does not establish that you
        meet a requirement.
      </p>
      <Label>
        Job description
        <Textarea
          maxLength={20000}
          onChange={(event) => onJobChange(event.target.value)}
          value={job}
        />
      </Label>
      <Button disabled={!job.trim() || disabled} onClick={onReview} type="button" variant="outline">
        Review matching evidence
      </Button>
      {review && (
        <>
          <p>
            {review.length
              ? "Choose existing items for a separate version. Nothing is selected automatically."
              : "No matching evidence found. No qualifications have been added."}
          </p>
          {review.map((item) => {
            const key = item.key;
            return (
              <Label key={key}>
                <Input
                  checked={selected.includes(key)}
                  onChange={(event) =>
                    onSelect(
                      event.target.checked
                        ? [...selected, key]
                        : selected.filter((entry) => entry !== key),
                    )
                  }
                  type="checkbox"
                />
                {item.title} — Matching terms: {item.matched.join(", ")}
              </Label>
            );
          })}
          <Button disabled={disabled || !selected.length} onClick={onCreate} type="button">
            Create reviewed job version
          </Button>
          {children}
        </>
      )}
    </section>
  );
}
