import type { WinnerReview } from "@shared/mezatonline-lib/repositories/seller-reputation";
import { NativeSelect } from "@shared/ui_old/native-select";

import type { Messages } from "@mezatonline/i18n";

import { Banner } from "../../components/banner";
import { Button } from "../../components/button";
import { Label } from "../../components/label";
import { Textarea } from "../../components/textarea";

export function WinnerReviewForm({
  action,
  labels,
  review,
  status,
}: {
  action: (form: FormData) => Promise<void>;
  labels: Messages["sellerReputation"];
  review: WinnerReview;
  status?: string;
}) {
  return (
    <section
      aria-labelledby="winner-review-title"
      className="mt-5 grid max-w-2xl gap-3 rounded-xl border bg-card p-5"
    >
      <h2 className="font-display text-2xl" id="winner-review-title">
        {labels.reviewTitle}
      </h2>
      <p className="text-sm text-muted-foreground">{labels.publicNote}</p>
      {status === "failed" && (
        <Banner role="alert" variant="destructive">
          {labels.failed}
        </Banner>
      )}
      {status === "saved" && (
        <Banner role="status" variant="success">
          {labels.saved}
        </Banner>
      )}
      <form action={action} className="grid gap-3">
        <Label htmlFor="review-stars">{labels.stars}</Label>
        <NativeSelect
          className="min-h-11 rounded-lg border bg-background px-2"
          defaultValue={review.stars ? String(review.stars) : ""}
          id="review-stars"
          name="rating"
          required
          unstyled
        >
          <option disabled value="">
            {labels.choose}
          </option>
          {[1, 2, 3, 4, 5].map((rating) => (
            <option key={rating} value={rating}>
              {rating}
            </option>
          ))}
        </NativeSelect>
        <Label htmlFor="review-body">{labels.note}</Label>
        <Textarea defaultValue={review.body ?? ""} id="review-body" maxLength={1000} name="note" />
        <div className="flex flex-wrap gap-2">
          <Button name="operation" type="submit" value="save">
            {labels.save}
          </Button>
          {review.stars !== null && (
            <Button
              formNoValidate
              name="operation"
              type="submit"
              value="withdraw"
              variant="outline"
            >
              {labels.withdraw}
            </Button>
          )}
        </div>
      </form>
    </section>
  );
}
