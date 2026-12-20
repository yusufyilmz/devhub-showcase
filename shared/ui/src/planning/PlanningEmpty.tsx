import { CalendarDays } from "lucide-react";

import { Button } from "../actions/button";
import { EmptyState } from "../feedback/empty-state";

/** The centred empty message shared by the agenda and the daily schedule. */
export function PlanningEmpty({
  actionLabel,
  description,
  onAction,
  title,
}: {
  actionLabel: string;
  description: string;
  onAction?: () => void;
  title: string;
}) {
  return (
    <EmptyState
      actions={onAction ? <Button onClick={onAction}>{actionLabel}</Button> : undefined}
      className="items-center text-center"
      description={description}
      icon={<CalendarDays />}
      title={title}
    />
  );
}
