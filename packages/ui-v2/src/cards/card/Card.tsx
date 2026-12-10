import { cn } from "cn";

import { cardVariants } from "./styles";
import type { CardProps } from "./types";

export function Card({
  children,
  className,
  description,
  layout = "stack",
  showBody = true,
  showDescription = true,
  title,
  type = "default",
  ...props
}: CardProps) {
  const visibleDescription = showDescription && description ? description : null;
  return (
    <article
      className={cn(cardVariants({ layout, type }), className)}
      data-layout={layout}
      data-slot="card"
      data-type={type}
      {...props}
    >
      {title || visibleDescription ? (
        <header className="flex min-w-0 flex-col gap-1">
          {title ? <h3 className="text-base font-semibold leading-5">{title}</h3> : null}
          {visibleDescription ? (
            <p className="text-sm leading-5 text-muted-foreground">{visibleDescription}</p>
          ) : null}
        </header>
      ) : null}
      {showBody && children ? <div className="text-sm leading-5">{children}</div> : null}
    </article>
  );
}
