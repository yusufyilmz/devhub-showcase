"use client";

import { useFormStatus } from "react-dom";

import { Send } from "lucide-react";

import type { Messages } from "@mezatonline/i18n";

import { Button } from "../../components/button";
import { DecorativeIcon } from "../../components/decorative-icon";

export function SubmitReviewButton({ labels }: { labels: Messages["sellerItems"] }) {
  const { pending } = useFormStatus();
  return (
    <Button aria-busy={pending} disabled={pending} type="submit">
      <DecorativeIcon className="rtl:-scale-x-100" icon={Send} />
      {pending ? labels.submitting : labels.submitReview}
    </Button>
  );
}
