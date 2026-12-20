"use client";

import { type FormEvent, useEffect, useId, useLayoutEffect, useRef, useState } from "react";

import { Plus } from "lucide-react";

import { Button } from "@mydevstudio/ui/button";
import { Card } from "@mydevstudio/ui/card";
import { Checkbox } from "@mydevstudio/ui/checkbox";
import { Input } from "@mydevstudio/ui/input";
import { Section } from "@mydevstudio/ui/section";
import { SectionHeading } from "@mydevstudio/ui/section-heading";

import { type Submission, useSubmission } from "./useSubmission";

export type DailyTask = {
  id: string;
  title: string;
  time?: string;
  source?: string;
  status?: string;
  completed: boolean | "indeterminate";
};

export type DailyTasksProps = {
  title: string;
  eyebrow?: string;
  description?: string;
  items: readonly DailyTask[];
  labels: {
    add: string;
    save: string;
    cancel: string;
    titleField: string;
    quickAddPlaceholder?: string;
    saveFailed: string;
    edit: (title: string) => string;
    complete: (title: string) => string;
  };
  onSave?: (title: string, id?: string) => Submission;
  onToggle?: (id: string, completed: boolean) => Submission;
};

export type TaskEntryProps = Pick<DailyTasksProps, "labels" | "onSave"> & {
  item?: DailyTask;
  onFinish?: () => void;
};

export function TaskEntry(props: TaskEntryProps) {
  return <EntryForm key={props.item?.id} {...props} />;
}

function EntryForm({ item, labels, onSave, onFinish }: TaskEntryProps) {
  const [value, setValue] = useState(item?.title ?? "");
  const input = useRef<HTMLInputElement>(null);
  const errorId = useId();
  const { failed, saving, submit } = useSubmission();

  const taskId = item?.id;
  useEffect(() => {
    if (taskId || failed) input.current?.focus();
  }, [taskId, failed]);

  async function save(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const title = value.trim();
    if (!onSave || !title || saving) return;
    if (await submit(() => onSave(title, item?.id))) {
      if (item) onFinish?.();
      else {
        setValue("");
        input.current?.focus();
      }
    }
  }

  return (
    <form
      aria-busy={saving}
      aria-label={item ? labels.edit(item.title) : labels.add}
      className="@container min-w-0"
      onSubmit={save}
    >
      <div className="flex min-w-0 flex-col gap-sm @min-[25rem]:flex-row @min-[25rem]:items-center">
        <Input
          aria-describedby={failed ? errorId : undefined}
          aria-invalid={failed || undefined}
          aria-label={labels.titleField}
          className="min-w-0 @min-[25rem]:flex-1"
          disabled={!onSave}
          onChange={(event) => setValue(event.target.value)}
          onKeyDown={(event) => {
            if (event.key === "Escape" && onFinish && !saving) {
              event.stopPropagation();
              onFinish();
            }
          }}
          placeholder={item ? undefined : labels.quickAddPlaceholder}
          readOnly={saving}
          ref={input}
          required
          value={value}
        />
        <div className="flex flex-wrap gap-xs">
          <Button disabled={!onSave || saving || !value.trim()} size="sm" type="submit">
            {!item && <Plus aria-hidden />}
            {item ? labels.save : labels.add}
          </Button>
          {onFinish && (
            <Button disabled={saving} onClick={onFinish} size="sm" type="button" variant="outline">
              {labels.cancel}
            </Button>
          )}
        </div>
      </div>
      {failed && (
        <p className="mt-xs text-sm text-destructive" id={errorId} role="alert">
          {labels.saveFailed}
        </p>
      )}
    </form>
  );
}

function TaskRow({
  item,
  labels,
  onSave,
  onToggle,
  editing,
  select,
}: Pick<DailyTasksProps, "labels" | "onSave" | "onToggle"> & {
  item: DailyTask;
  editing?: string;
  select: (id?: string) => void;
}) {
  const opener = useRef<HTMLButtonElement>(null);
  const { submit, failed, saving } = useSubmission();
  const restoreFocus = useRef(false);
  useLayoutEffect(() => {
    if (!editing && restoreFocus.current) opener.current?.focus();
    restoreFocus.current = false;
  }, [editing]);
  function finish() {
    restoreFocus.current = true;
    select();
  }
  return (
    <li className="grid min-w-0 gap-xs py-sm">
      {editing === item.id ? (
        <TaskEntry item={item} labels={labels} onFinish={finish} onSave={onSave} />
      ) : (
        <div className="flex min-w-0 items-center gap-sm">
          <Checkbox
            aria-label={labels.complete(item.title)}
            checked={item.completed}
            disabled={!onToggle || saving}
            onCheckedChange={(checked) => {
              if (onToggle) submit(() => onToggle(item.id, checked === true));
            }}
          />
          <div className="grid min-w-0 flex-1 gap-xs">
            <Button
              aria-label={labels.edit(item.title)}
              className="h-auto min-w-0 justify-self-start whitespace-normal p-0 text-left wrap-anywhere data-[completed=true]:text-muted-foreground data-[completed=true]:line-through"
              data-completed={item.completed}
              disabled={!onSave || !!editing || saving}
              onClick={() => select(item.id)}
              ref={opener}
              size="sm"
              type="button"
              variant="link"
            >
              {item.title}
            </Button>
            {item.source && <span className="text-sm text-muted-foreground">{item.source}</span>}
          </div>
          <div className="grid max-w-1/3 justify-items-end text-right text-xs text-muted-foreground">
            {item.status && <span>{item.status}</span>}
            {item.time && <span className="tabular-nums">{item.time}</span>}
          </div>
        </div>
      )}
      {failed && (
        <p className="text-sm text-destructive" role="alert">
          {labels.saveFailed}
        </p>
      )}
    </li>
  );
}

export function DailyTasks({
  title,
  eyebrow,
  description,
  items,
  labels,
  onSave,
  onToggle,
}: DailyTasksProps) {
  const id = useId();
  const [selected, select] = useState<string>();
  const editing = items.find((item) => item.id === selected)?.id;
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
      <div hidden={!!editing}>
        <TaskEntry labels={labels} onSave={onSave} />
      </div>
      {items.length > 0 && (
        <Card className="min-w-0 px-md" layout="plain" type="outline">
          <ol className="m-0 list-none divide-y divide-border p-0">
            {items.map((item) => (
              <TaskRow
                editing={editing}
                item={item}
                key={item.id}
                labels={labels}
                onSave={onSave}
                onToggle={onToggle}
                select={select}
              />
            ))}
          </ol>
        </Card>
      )}
    </Section>
  );
}
