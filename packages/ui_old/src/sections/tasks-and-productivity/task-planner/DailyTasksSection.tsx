"use client";

import "./daily-tasks-section.css";

import {
  type FormEvent,
  type ReactNode,
  useEffect,
  useId,
  useLayoutEffect,
  useRef,
  useState,
} from "react";

import { Button } from "../../../actions/button";
import { Card } from "../../../cards";
import { Badge } from "../../../core/badge";
import { Progress } from "../../../core/progress";
import { Checkbox } from "../../../forms/checkbox/checkbox";
import { Input } from "../../../forms/input/input";
import { Label } from "../../../forms/label";
import { SectionHeading } from "../../../typography";
import { SectionFrame } from "../../section/section-frame";

type Task = {
  id: string;
  title: string;
  time?: string;
  source?: string;
  status?: string;
  completed: boolean;
};

type DailyTasksLabels = {
  add: string;
  save: string;
  cancel: string;
  titleField: string;
  saveFailed: string;
  edit: (title: string) => string;
  complete: (title: string) => string;
  editHeading?: string;
  quickAddPlaceholder?: string;
  summary?: (remaining: number, completed: number) => string;
};

type FocusSession = {
  durationSeconds: number;
  remainingSeconds: number;
  eyebrow: string;
  task: string;
  remainingLabel: string;
  progressLabel: string;
  paused: boolean;
  pauseAction?: { pauseLabel: string; resumeLabel: string; onChange: (paused: boolean) => void };
  endAction?: { label: string; onEnd: () => void };
};

export interface DailyTasksSectionProps {
  description?: string;
  eyebrow?: string;
  focusSession?: FocusSession;
  initialEditedTaskId?: string;
  items: readonly Task[];
  labels: DailyTasksLabels;
  layout?: "daily-list" | "inline-edit" | "task-grid" | "focus-session";
  onSave: (title: string, id?: string) => void | Promise<void>;
  onToggle: (id: string, completed: boolean) => void;
  openWeek?: { label: string; onOpen: () => void };
  title: string;
}

function focusTiming({ durationSeconds, remainingSeconds }: FocusSession) {
  const duration = Number.isFinite(durationSeconds) ? Math.max(0, durationSeconds) : 0;
  const remaining = Number.isFinite(remainingSeconds)
    ? Math.max(0, Math.min(duration, remainingSeconds))
    : 0;
  const shown = Math.ceil(remaining);
  return {
    display: `${String(Math.floor(shown / 60)).padStart(2, "0")}:${String(shown % 60).padStart(2, "0")}`,
    progress: duration ? (1 - remaining / duration) * 100 : 0,
  };
}

function FocusActions({ endAction, pauseAction, paused }: FocusSession) {
  if (!pauseAction && !endAction) return null;
  return (
    <div className="daily-task-actions">
      {pauseAction && (
        <Button onClick={() => pauseAction.onChange(!paused)} size="sm" type="button">
          {paused ? pauseAction.resumeLabel : pauseAction.pauseLabel}
        </Button>
      )}
      {endAction && (
        <Button onClick={endAction.onEnd} size="sm" type="button" variant="outline">
          {endAction.label}
        </Button>
      )}
    </div>
  );
}

function taskLayout(layout: DailyTasksSectionProps["layout"], editing: boolean, focused: boolean) {
  if (focused) return "focus-session";
  if (layout === "task-grid") return "task-grid";
  return editing ? "inline-edit" : "daily-list";
}

export function DailyTasksSection({
  title,
  description,
  eyebrow,
  focusSession,
  items,
  labels,
  initialEditedTaskId,
  layout,
  openWeek,
  onSave,
  onToggle,
}: DailyTasksSectionProps) {
  const headingId = useId();
  const [editing, setEditing] = useState(
    initialEditedTaskId ?? (layout === "inline-edit" ? items[0]?.id : undefined),
  );
  const focus = layout === "focus-session" ? focusSession : undefined;
  const timing = focus ? focusTiming(focus) : undefined;
  const activeEdit = items.find(({ id }) => id === editing)?.id;
  const activeLayout = taskLayout(layout, Boolean(activeEdit), Boolean(focus));
  const completed = items.filter((item) => item.completed).length;
  const summary = description ?? labels.summary?.(items.length - completed, completed);

  return (
    <SectionFrame
      className="daily-tasks-section"
      context="composed"
      heading={
        <SectionHeading
          description={focus ? `${focus.remainingLabel} · ${focus.task}` : summary}
          eyebrow={focus?.eyebrow ?? eyebrow}
          id={headingId}
          level={2}
          title={timing?.display ?? title}
        />
      }
      layout={activeLayout}
      sectionType="daily-tasks"
    >
      <div className="daily-tasks-content">
        {focus && timing && (
          <Progress
            aria-label={focus.progressLabel}
            className="daily-task-progress"
            value={timing.progress}
          />
        )}
        <TaskEntry
          hideQuickAdd={Boolean(activeEdit || focus)}
          labels={labels}
          onSave={onSave}
          openWeek={focus ? undefined : openWeek}
        >
          <Card className="daily-task-panel" interaction="static" layout="plain" variant="outline">
            {/* biome-ignore lint/a11y/noRedundantRoles: Preserve ordered-list semantics in Safari when markers are hidden. */}
            <ol className="daily-task-list" role="list">
              {items.map((item) => (
                <TaskRow
                  editing={activeEdit === item.id}
                  item={item}
                  key={item.id}
                  labels={labels}
                  onEdit={() => setEditing(item.id)}
                  onFinish={() =>
                    setEditing((current) => (current === item.id ? undefined : current))
                  }
                  onSave={onSave}
                  onToggle={onToggle}
                />
              ))}
            </ol>
          </Card>
        </TaskEntry>
        {focus && <FocusActions {...focus} />}
      </div>
    </SectionFrame>
  );
}

function TaskRow({
  editing,
  item,
  labels,
  onEdit,
  onFinish,
  onSave,
  onToggle,
}: Pick<DailyTasksSectionProps, "labels" | "onSave" | "onToggle"> & {
  editing: boolean;
  item: Task;
  onEdit: () => void;
  onFinish: () => void;
}) {
  const opener = useRef<HTMLButtonElement>(null);
  const restoreFocus = useRef(false);
  useLayoutEffect(() => {
    if (!editing && restoreFocus.current) opener.current?.focus();
    restoreFocus.current = false;
  }, [editing]);

  return (
    <li className="daily-task-row" data-completed={item.completed}>
      <div className="daily-task-line" hidden={editing}>
        <Checkbox
          aria-label={labels.complete(item.title)}
          checked={item.completed}
          onCheckedChange={(checked) => onToggle(item.id, checked === true)}
        />
        <div className="daily-task-copy">
          <Button
            aria-expanded={editing}
            aria-label={labels.edit(item.title)}
            className="daily-task-title"
            onClick={onEdit}
            ref={opener}
            size="sm"
            type="button"
            variant="link"
          >
            {item.title}
          </Button>
          {item.source && <span className="daily-task-secondary">{item.source}</span>}
        </div>
        {(item.time || item.status) && (
          <div className="daily-task-metadata">
            {item.status && (
              <Badge className="daily-task-status" variant="secondary">
                {item.status}
              </Badge>
            )}
            {item.time && <span className="daily-task-time daily-task-secondary">{item.time}</span>}
          </div>
        )}
      </div>
      {editing && (
        <TaskEntry
          item={item}
          labels={labels}
          onFinish={() => {
            restoreFocus.current = true;
            onFinish();
          }}
          onSave={onSave}
        />
      )}
    </li>
  );
}

function QuickAddActions({
  disabled,
  formId,
  label,
  openWeek,
  showAdd,
}: {
  disabled: boolean;
  formId: string;
  label: string;
  openWeek?: DailyTasksSectionProps["openWeek"];
  showAdd: boolean;
}) {
  if (!showAdd && !openWeek) return null;
  return (
    <div className="daily-task-actions">
      {showAdd && (
        <Button disabled={disabled} form={formId} size="sm" type="submit">
          {label}
        </Button>
      )}
      {openWeek && (
        <Button onClick={openWeek.onOpen} size="sm" type="button" variant="outline">
          {openWeek.label}
        </Button>
      )}
    </div>
  );
}

export function TaskEntry({
  defaultValue,
  fieldLabel,
  initialFailed = false,
  children,
  hideQuickAdd,
  item,
  labels,
  onFinish,
  onSave,
  openWeek,
}: {
  children?: ReactNode;
  hideQuickAdd?: boolean;
  item?: Pick<Task, "id" | "title">;
  defaultValue?: string;
  fieldLabel?: string;
  initialFailed?: boolean;
  labels: DailyTasksLabels;
  onFinish?: () => void;
  onSave: DailyTasksSectionProps["onSave"];
  openWeek?: DailyTasksSectionProps["openWeek"];
}) {
  const formId = useId();
  const [value, setValue] = useState(defaultValue ?? item?.title ?? "");
  const [failed, setFailed] = useState(initialFailed);
  const [saving, setSaving] = useState(false);
  const inputRef = useRef<HTMLInputElement>(null);
  const isEditing = Boolean(item);
  const submitDisabled = saving || !value.trim();

  useEffect(() => {
    if (isEditing) inputRef.current?.focus();
  }, [isEditing]);

  async function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const next = value.trim();
    if (submitDisabled) return;
    setFailed(false);
    setSaving(true);
    try {
      await onSave(next, item?.id);
      if (onFinish) onFinish();
      else setValue("");
    } catch {
      setFailed(true);
      inputRef.current?.focus();
    } finally {
      setSaving(false);
    }
  }

  const showForm = isEditing || !hideQuickAdd;
  const visibleLabel = fieldLabel || (isEditing && labels.editHeading);
  const formClassName = isEditing
    ? "daily-task-entry daily-task-entry-editing"
    : "daily-task-entry";
  const formLabel = item ? labels.edit(item.title) : labels.add;
  return (
    <>
      {showForm && (
        <form aria-label={formLabel} className={formClassName} id={formId} onSubmit={submit}>
          {visibleLabel && (
            <Label className="font-semibold" htmlFor={`${formId}-input`} unstyled>
              {visibleLabel}
            </Label>
          )}
          <Input
            aria-describedby={failed ? `${formId}-error` : undefined}
            aria-invalid={failed || undefined}
            aria-label={labels.titleField}
            className="min-w-0"
            id={`${formId}-input`}
            onChange={(event) => setValue(event.target.value)}
            placeholder={isEditing ? undefined : labels.quickAddPlaceholder}
            readOnly={saving}
            ref={inputRef}
            required
            value={value}
          />
          {failed && (
            <p className="text-sm text-destructive" id={`${formId}-error`} role="alert">
              {labels.saveFailed}
            </p>
          )}
          {isEditing && (
            <TaskEditActions
              disabled={submitDisabled}
              labels={labels}
              onCancel={onFinish}
              saving={saving}
            />
          )}
        </form>
      )}
      {children}
      {!isEditing && (
        <QuickAddActions
          disabled={submitDisabled}
          formId={formId}
          label={labels.add}
          openWeek={openWeek}
          showAdd={showForm}
        />
      )}
    </>
  );
}

function TaskEditActions({
  disabled,
  labels,
  onCancel,
  saving,
}: {
  disabled: boolean;
  labels: DailyTasksLabels;
  onCancel?: () => void;
  saving: boolean;
}) {
  return (
    <div className="daily-task-actions">
      <Button disabled={disabled} size="sm" type="submit">
        {labels.save}
      </Button>
      {onCancel && (
        <Button disabled={saving} onClick={onCancel} size="sm" type="button" variant="outline">
          {labels.cancel}
        </Button>
      )}
    </div>
  );
}
