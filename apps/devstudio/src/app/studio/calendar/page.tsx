import { redirect } from "next/navigation";

import { dateKey } from "@internal/utils/date";

import { CalendarWorkspace } from "@/features/calendar/components/CalendarWorkspace";
import { calendarSession } from "@/features/calendar/services/get-access";
import { googleConfig } from "@/features/calendar/services/get-google";

export const metadata = { title: "My Calendar" };

export default async function MyCalendarPage({
  searchParams,
}: {
  searchParams: Promise<{ google?: string | string[] }>;
}) {
  const { user } = await calendarSession();
  if (!user) redirect("/login");
  const { google } = await searchParams;

  return (
    <CalendarWorkspace
      accountId={user.id}
      googleConfigured={Boolean(googleConfig())}
      googleNotice={typeof google === "string" ? google : undefined}
      initialDate={dateKey("UTC")}
      key={user.id}
    />
  );
}
