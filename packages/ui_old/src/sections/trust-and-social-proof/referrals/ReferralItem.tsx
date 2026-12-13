import { Quote } from "lucide-react";

import { Card } from "../../../cards";
import { referralItemStyles } from "./styles";
import type { ReferralItemProps } from "./types";

export function ReferralItem({ referral, children }: ReferralItemProps) {
  const name = referral.name || "Anonymous";

  return (
    <Card
      asChild
      className={referralItemStyles.card}
      interaction="static"
      layout="plain"
      surface="portfolio"
    >
      <figure>
        <span
          aria-hidden="true"
          className="grid size-10 place-items-center rounded-lg bg-muted text-foreground"
        >
          <Quote className="size-5" />
        </span>
        {(referral.feedback || referral.recommendation) && (
          <blockquote className={referralItemStyles.quote}>
            <p className="m-0">{referral.feedback || referral.recommendation}</p>
            {referral.feedback && referral.recommendation && (
              <p className="m-0 text-sm text-muted-foreground">{referral.recommendation}</p>
            )}
          </blockquote>
        )}
        {children}
        <figcaption className="mt-auto flex items-center gap-sm border-t border-border/70 pt-md">
          <span
            aria-hidden="true"
            className="grid size-10 shrink-0 place-items-center rounded-full bg-muted font-semibold text-foreground"
          >
            {name.trim().slice(0, 1).toUpperCase()}
          </span>
          <div className="min-w-0 wrap-anywhere">
            <strong>{name}</strong>
            {referral.relationship && (
              <div className="text-sm text-muted-foreground">{referral.relationship}</div>
            )}
          </div>
        </figcaption>
      </figure>
    </Card>
  );
}
