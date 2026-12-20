"use client";

import { useId } from "react";

import { Button } from "@mydevstudio/ui/button";
import { Card } from "@mydevstudio/ui/card";
import { Input } from "@mydevstudio/ui/input";
import { Label } from "@mydevstudio/ui/label";
import { Section } from "@mydevstudio/ui/section";
import { SectionHeading } from "@mydevstudio/ui/section-heading";
import { SelectField, SelectItem } from "@mydevstudio/ui/select";
import { Switch } from "@mydevstudio/ui/switch";

import { type Submission, useSubmission } from "./useSubmission";

export type ScheduleReminder = {
  id: string;
  enabled: boolean;
  title: string;
  time: string;
  recurrence: string;
};

export type RemindersProps = {
  title: string;
  eyebrow?: string;
  description?: string;
  scheduleLabel: string;
  saveLabel: string;
  labels: {
    name: string;
    time: string;
    recurrence: string;
    enabled: (title: string) => string;
    saveFailed: string;
  };
  recurrenceOptions: readonly { label: string; value: string }[];
  reminders: readonly ScheduleReminder[];
  onChange?: (id: string, changes: Partial<Omit<ScheduleReminder, "id">>) => void;
  onSave?: () => Submission;
  saving?: boolean;
};

export function Reminders({
  title,
  eyebrow,
  description,
  scheduleLabel,
  saveLabel,
  labels,
  reminders,
  recurrenceOptions,
  onChange,
  onSave,
  saving,
}: RemindersProps) {
  const id = useId();
  const submission = useSubmission();
  const busy = saving || submission.saving;
  const disabled = busy || !onChange || !onSave;
  const invalid = reminders.some(
    (item) =>
      !item.title.trim() ||
      !item.time ||
      !recurrenceOptions.some(({ value }) => value === item.recurrence),
  );
  return (
    <Section
      aria-labelledby={id}
      className="gap-md wrap-anywhere"
      header={
        <SectionHeading
          description={description}
          eyebrow={eyebrow}
          id={id}
          level={2}
          title={title}
        />
      }
      layout="compact"
    >
      <Card className="@container min-w-0 p-md" layout="plain" type="outline">
        <form
          aria-busy={busy}
          aria-label={scheduleLabel}
          className="grid min-w-0 gap-md"
          onSubmit={(event) => {
            event.preventDefault();
            if (onSave && !disabled && !invalid && reminders.length) submission.submit(onSave);
          }}
        >
          <h3 className="text-sm font-semibold">{scheduleLabel}</h3>
          <ul className="m-0 list-none divide-y divide-border border-y border-border p-0">
            {reminders.map((item) => (
              <li
                className="grid min-w-0 grid-cols-[minmax(0,1fr)_auto] items-end gap-sm py-md @min-[33rem]:grid-cols-[minmax(0,1fr)_8rem_9rem_auto]"
                key={item.id}
              >
                <Label className="col-span-2 grid min-w-0 gap-xs text-xs @min-[33rem]:col-span-1">
                  {labels.name}
                  <Input
                    disabled={disabled}
                    onChange={(e) => onChange?.(item.id, { title: e.target.value })}
                    required
                    value={item.title}
                  />
                </Label>
                <Label className="grid min-w-0 gap-xs text-xs">
                  {labels.time}
                  <Input
                    disabled={disabled}
                    onChange={(e) => onChange?.(item.id, { time: e.target.value })}
                    required
                    type="time"
                    value={item.time}
                  />
                </Label>
                <Label className="col-span-2 row-start-3 grid min-w-0 gap-xs text-xs @min-[33rem]:col-span-1 @min-[33rem]:row-auto">
                  {labels.recurrence}
                  <SelectField
                    aria-label={labels.recurrence}
                    className="w-full"
                    disabled={disabled}
                    onValueChange={(recurrence) => onChange?.(item.id, { recurrence })}
                    value={item.recurrence}
                  >
                    {recurrenceOptions.map(({ label, value }) => (
                      <SelectItem key={value} value={value}>
                        {label}
                      </SelectItem>
                    ))}
                  </SelectField>
                </Label>
                <Switch
                  aria-label={labels.enabled(item.title)}
                  checked={item.enabled}
                  className="mb-sm"
                  disabled={disabled}
                  onCheckedChange={(enabled) => onChange?.(item.id, { enabled })}
                />
              </li>
            ))}
          </ul>
          {submission.failed && (
            <p className="text-sm text-destructive" role="alert">
              {labels.saveFailed}
            </p>
          )}
          <Button
            className="justify-self-start"
            disabled={disabled || invalid || !reminders.length}
            size="sm"
            type="submit"
          >
            {saveLabel}
          </Button>
        </form>
      </Card>
    </Section>
  );
}
