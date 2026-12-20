import { RevealCard } from "../../cards/reveal-card";
import { cn } from "../../styles/cn";
import type { FAQListProps } from "./types";

/** A list of independently expandable answers. The page supplies its own heading. */
export function FAQList({ className, items }: FAQListProps) {
  return (
    <div className={cn("grid min-w-0 content-start gap-sm", className)} data-slot="faq-list">
      {items.map(({ id, question, answer }) => (
        <RevealCard
          className={cn(
            "[&_div:has(>[data-reveal-toggle])]:grid [&_div:has(>[data-reveal-toggle])]:grid-cols-[minmax(0,1fr)_auto] [&_div:has(>[data-reveal-toggle])]:gap-x-(--spacing-sm)",
            "[&_h3]:self-center [&_h3]:text-sm",
            "[&_[data-reveal-toggle]]:mt-0 [&_[data-reveal-toggle]]:self-center [&_[data-reveal-toggle]]:border-0 [&_[data-reveal-toggle]]:shadow-none",
            "[&_[data-slot=reveal-card-details]]:col-span-full",
          )}
          details={typeof answer === "string" ? <p>{answer}</p> : answer}
          heading={question}
          key={id ?? question}
          subject={question}
        />
      ))}
    </div>
  );
}
