"use client";

import { type FormEvent, useId } from "react";

import { useMessages } from "@internal/config/i18n/react";
import type { CalendarItem, TaskDraft } from "@internal/types";
import { Button } from "@mydevstudio/ui/button";
import { Checkbox } from "@mydevstudio/ui/checkbox";
import { Input } from "@mydevstudio/ui/input";
import { Label } from "@mydevstudio/ui/label";
import { Textarea } from "@mydevstudio/ui/textarea";

export function TaskForm({
  busy,
  date,
  onCancel,
  onSubmit,
  task,
}: {
  busy: boolean;
  date: string;
  onCancel: () => void;
  onSubmit: (draft: TaskDraft) => void;
  task?: CalendarItem;
}) {
  const id = useId();
  const { scheduleFields, taskForm } = useMessages().calendar;

  function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (busy || !event.currentTarget.reportValidity()) return;

    const data = new FormData(event.currentTarget);
    onSubmit({
      completed: data.has("completed"),
      date: String(data.get("date")),
      description: String(data.get("description")).trim(),
      time: String(data.get("time")) || null,
      title: String(data.get("title")).trim(),
    });
  }

  return (
    <form aria-busy={busy} className="grid gap-4" onSubmit={submit}>
      <fieldset className="grid min-w-0 gap-4" disabled={busy}>
        <div className="grid gap-2">
          <Label htmlFor={`${id}-title`}>{taskForm.title}</Label>
          <Input
            defaultValue={task?.title}
            id={`${id}-title`}
            maxLength={160}
            name="title"
            pattern={".*\\S.*"}
            required
          />
        </div>
        <div className="grid gap-2">
          <Label htmlFor={`${id}-description`}>{taskForm.description}</Label>
          <Textarea
            defaultValue={task?.description}
            id={`${id}-description`}
            maxLength={2000}
            name="description"
            rows={3}
          />
        </div>
        <div className="grid min-w-0 gap-4 sm:grid-cols-2">
          <div className="grid min-w-0 gap-2">
            <Label htmlFor={`${id}-date`}>{scheduleFields.date}</Label>
            <Input defaultValue={date} id={`${id}-date`} name="date" required type="date" />
          </div>
          <div className="grid min-w-0 gap-2">
            <Label htmlFor={`${id}-time`}>{taskForm.timeOptional}</Label>
            <Input defaultValue={task?.time} id={`${id}-time`} name="time" type="time" />
          </div>
        </div>
        <div className="flex items-center gap-2">
          <Checkbox defaultChecked={task?.completed} id={`${id}-completed`} name="completed" />
          <Label htmlFor={`${id}-completed`}>{taskForm.completed}</Label>
        </div>
      </fieldset>
      <div className="flex flex-wrap justify-end gap-2">
        <Button disabled={busy} onClick={onCancel} type="button" variant="outline">
          {taskForm.cancel}
        </Button>
        <Button disabled={busy} type="submit">
          {busy ? taskForm.saving : task ? taskForm.saveChanges : taskForm.addTask}
        </Button>
      </div>
    </form>
  );
}
