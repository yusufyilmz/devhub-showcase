import type { ReactNode } from "react";

import { ChevronDown } from "lucide-react";

export function FAQItem({
  number,
  question,
  answer,
  defaultOpen,
}: {
  number: string;
  question: string;
  answer: ReactNode;
  defaultOpen?: boolean;
}) {
  return (
    <details className="group min-w-0 border-b border-border" open={defaultOpen}>
      <summary className="flex cursor-pointer list-none items-baseline gap-sm rounded-sm py-md focus-visible:outline-2 focus-visible:outline-ring [&::-webkit-details-marker]:hidden">
        <span className="font-mono text-sm text-muted-foreground">{number}</span>
        <span className="flex-1 text-lg font-semibold group-hover:text-primary">{question}</span>
        <ChevronDown
          aria-hidden="true"
          className="size-4 shrink-0 self-center group-open:rotate-180"
        />
      </summary>
      <div className="pb-md text-muted-foreground">{answer}</div>
    </details>
  );
}
