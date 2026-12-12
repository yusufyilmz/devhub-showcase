import type { ReactNode } from "react";

import { Empty, EmptyDescription, EmptyHeader, EmptyMedia, EmptyTitle } from "@shared/ui_old/empty";
import { cn } from "cn";
import { Inbox } from "lucide-react";

import { DecorativeIcon } from "./decorative-icon";

export function ViewEmptyState({
  className,
  description,
  icon,
  title,
}: {
  className?: string;
  description?: ReactNode;
  icon?: ReactNode;
  title: ReactNode;
}) {
  return (
    <Empty className={cn("w-full rounded-2xl border border-dashed bg-secondary/25", className)}>
      <EmptyHeader>
        <EmptyMedia className="bg-secondary text-brand-accent" variant="icon">
          {icon ?? <DecorativeIcon icon={Inbox} size={24} />}
        </EmptyMedia>
        <EmptyTitle>{title}</EmptyTitle>
        {description ? <EmptyDescription>{description}</EmptyDescription> : null}
      </EmptyHeader>
    </Empty>
  );
}
