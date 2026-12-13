"use client";

import { Bell } from "lucide-react";

import { Button } from "../../../actions/button";
import {
  Dialog,
  DialogClose,
  DialogContent,
  DialogTitle,
  DialogTrigger,
} from "../../../overlays/dialog";
import { ActivityPanelContent, type ActivityPanelProps } from "../../../socials/activity/Activity";

export type NotificationsSectionProps = Pick<
  ActivityPanelProps,
  "items" | "onItemClick" | "onRetry" | "state"
> & {
  title: string;
  closeLabel: string;
  defaultOpen?: boolean;
};

export function NotificationsSection({
  title,
  closeLabel,
  defaultOpen,
  ...activity
}: NotificationsSectionProps) {
  const unread = activity.items?.some((item) => !item.read);
  return (
    <Dialog defaultOpen={defaultOpen}>
      <DialogTrigger asChild>
        <Button aria-label={title} className="relative size-11" size="icon" variant="outline">
          <Bell aria-hidden="true" />
          {unread && <span className="absolute top-1 right-1 size-2 rounded-full bg-primary" />}
        </Button>
      </DialogTrigger>
      <DialogContent
        aria-describedby={undefined}
        className="max-h-[calc(100dvh-2rem)] w-[352px] max-w-[calc(100%-2rem)] gap-xs overflow-y-auto rounded-xl bg-card p-0"
        showCloseButton={false}
      >
        <div className="grid gap-md rounded-xl border-b border-border p-md">
          <DialogTitle className="text-2xl">{title}</DialogTitle>
          <ActivityPanelContent {...activity} />
        </div>
        <DialogClose asChild>
          <Button className="m-xs justify-self-start" variant="ghost">
            {closeLabel}
          </Button>
        </DialogClose>
      </DialogContent>
    </Dialog>
  );
}
