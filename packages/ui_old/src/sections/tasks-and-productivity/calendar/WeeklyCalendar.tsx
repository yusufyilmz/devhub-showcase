import { EventCalendar, type EventCalendarProps } from "../../../planning/event-calendar";
import { SectionContentFrame } from "../../section/section-content-frame";

export type WeeklyCalendarProps = {
  title: string;
  description?: string;
  eyebrow?: string;
  calendar: EventCalendarProps;
};
export function WeeklyCalendar({ title, description, eyebrow, calendar }: WeeklyCalendarProps) {
  return (
    <SectionContentFrame
      className="@container mx-auto max-w-[67.5rem] gap-md py-lg"
      description={description}
      eyebrow={eyebrow}
      headingVariant="display"
      sectionType="weekly-calendar"
      title={title}
    >
      <EventCalendar compactWeekAgenda view="week" {...calendar} />
    </SectionContentFrame>
  );
}
