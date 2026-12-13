import type { ReactNode } from "react";

import { EmptyState } from "@shared/ui/empty-state";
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
    <EmptyState
      className={cn(
        "w-full items-center gap-4 rounded-2xl border border-dashed bg-secondary/25 p-6 text-center [&_[data-slot=empty-state-icon]]:bg-secondary [&_[data-slot=empty-state-icon]]:text-brand-accent",
        className,
      )}
      description={description}
      icon={icon ?? <DecorativeIcon icon={Inbox} size={24} />}
      title={title}
    />
  );
}
