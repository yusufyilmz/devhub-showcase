import type { ReactNode } from "react";

import { Card } from "../../../cards";

export function Step({ number, title, body }: { number: string; title: string; body: ReactNode }) {
  return (
    <Card asChild layout="plain" surface="portfolio">
      <li className="grid min-w-0 gap-sm p-md @xs:grid-cols-[auto_minmax(0,1fr)]">
        <span
          aria-hidden="true"
          className="grid size-9 place-items-center rounded-full border border-border/75 bg-muted/35 text-sm font-semibold text-foreground"
        >
          {number}
        </span>
        <div className="min-w-0">
          <h3>{title}</h3>
          {body}
        </div>
      </li>
    </Card>
  );
}
