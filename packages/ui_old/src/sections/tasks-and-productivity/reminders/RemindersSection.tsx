"use client";

import { useId } from "react";

import { Button } from "../../../actions/button";
import { Switch } from "../../../actions/switch";
import { Card } from "../../../cards";
import { Input } from "../../../forms/input/input";
import { NativeSelect, NativeSelectOption } from "../../../forms/native-select";
import { SectionHeading } from "../../../typography";
import { SectionFrame } from "../../section/section-frame";

export type ScheduleReminder = {
  id: string;
  title: string;
  enabled: boolean;
  time: string;
  recurrence: string;
};

export interface RemindersSectionProps {
  description?: string;
  eyebrow?: string;
  labels: { name: string; time: string; recurrence: string; enabled: (title: string) => string };
  onChange: (id: string, changes: Partial<Omit<ScheduleReminder, "id">>) => void;
  onSave: () => void;
  recurrenceOptions: readonly { value: string; label: string }[];
  reminders: readonly ScheduleReminder[];
  saveLabel: string;
  saving?: boolean;
  scheduleLabel: string;
  title: string;
}

type ReminderFieldsProps = Pick<
  RemindersSectionProps,
  "labels" | "onChange" | "recurrenceOptions"
> & {
  reminder: ScheduleReminder;
};

function ReminderFields({ reminder, recurrenceOptions, labels, onChange }: ReminderFieldsProps) {
  return (
    <li className="grid min-w-0 grid-cols-[minmax(0,1fr)_auto_auto] items-center gap-xs py-sm">
      <div className="grid min-w-0 content-start">
        <Input
          aria-label={labels.name}
          className="h-8 min-w-0 border-transparent px-0 font-semibold shadow-none"
          onChange={(event) => onChange(reminder.id, { title: event.target.value })}
          value={reminder.title}
        />
        <NativeSelect
          aria-label={labels.recurrence}
          className="min-w-0 max-w-full justify-self-start rounded-sm bg-card text-xs text-muted-foreground"
          onChange={(event) => onChange(reminder.id, { recurrence: event.target.value })}
          unstyled
          value={reminder.recurrence}
        >
          {recurrenceOptions.map((option) => (
            <NativeSelectOption key={option.value} value={option.value}>
              {option.label}
            </NativeSelectOption>
          ))}
        </NativeSelect>
      </div>
      <Input
        aria-label={labels.time}
        className="h-8 w-auto border-transparent px-1 text-sm shadow-none"
        onChange={(event) => onChange(reminder.id, { time: event.target.value })}
        type="time"
        value={reminder.time}
      />
      <Switch
        aria-label={labels.enabled(reminder.title)}
        checked={reminder.enabled}
        onCheckedChange={(enabled) => onChange(reminder.id, { enabled })}
      />
    </li>
  );
}

export function RemindersSection({
  title,
  description,
  eyebrow,
  reminders,
  scheduleLabel,
  saveLabel,
  onSave,
  saving,
  ...fields
}: RemindersSectionProps) {
  const titleId = useId();
  return (
    <SectionFrame
      className="items-start py-xl md:grid-cols-[minmax(0,1fr)_minmax(0,2fr)] md:gap-2xl"
      context="composed"
      heading={
        <SectionHeading
          description={description}
          eyebrow={eyebrow}
          id={titleId}
          level={2}
          title={title}
        />
      }
      layout="schedule-settings"
      sectionType="reminders"
    >
      <Card
        className="grid min-w-0 gap-xs p-md"
        interaction="static"
        layout="plain"
        variant="outline"
      >
        <h3 className="text-sm text-muted-foreground">{scheduleLabel}</h3>
        <ul className="m-0 list-none divide-y divide-border border-b border-border p-0">
          {reminders.map((reminder) => (
            <ReminderFields {...fields} key={reminder.id} reminder={reminder} />
          ))}
        </ul>
        <Button
          className="mt-xs justify-self-start"
          disabled={saving}
          onClick={onSave}
          size="sm"
          type="button"
        >
          {saveLabel}
        </Button>
      </Card>
    </SectionFrame>
  );
}
