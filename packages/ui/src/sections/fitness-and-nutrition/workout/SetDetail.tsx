"use client";

import { Card } from "../../../cards";
import { Input } from "../../../forms/input/input";
import { Label } from "../../../forms/label";

export interface SetInputs {
  load: string;
  loadLabel: string;
  onChange: (changes: { reps?: string; load?: string }) => void;
  reps: string;
  repsLabel: string;
}

export interface SetDetailProps {
  context?: string;
  detail?: string;
  inputs?: SetInputs;
  mode: "entry" | "rest" | "logged";
  value: string;
}

export function SetDetail({ mode, context, value, detail, inputs }: SetDetailProps) {
  return (
    <Card
      className="grid min-w-0 content-start gap-sm p-5 wrap-anywhere"
      interaction="static"
      layout="plain"
      variant="outline"
    >
      {context && <p className="m-0 text-xs font-medium text-primary uppercase">{context}</p>}
      <p
        className="m-0 text-3xl leading-tight font-semibold tracking-tight tabular-nums"
        role={mode === "rest" ? "timer" : undefined}
      >
        {value}
      </p>
      {mode === "entry" && inputs && (
        <div className="grid min-w-0 grid-cols-2 gap-sm">
          <Label className="grid min-w-0 gap-xs text-sm" unstyled>
            {inputs.repsLabel}
            <Input
              min={0}
              onChange={(event) => inputs.onChange({ reps: event.target.value })}
              type="number"
              value={inputs.reps}
            />
          </Label>
          <Label className="grid min-w-0 gap-xs text-sm" unstyled>
            {inputs.loadLabel}
            <Input
              min={0}
              onChange={(event) => inputs.onChange({ load: event.target.value })}
              step="any"
              type="number"
              value={inputs.load}
            />
          </Label>
        </div>
      )}
      {detail && <p className="m-0 text-sm text-muted-foreground">{detail}</p>}
    </Card>
  );
}
