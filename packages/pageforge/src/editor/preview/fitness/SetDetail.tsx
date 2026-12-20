"use client";
import { Badge } from "@mydevstudio/ui/badge";
import { Card } from "@mydevstudio/ui/card";
import { Input } from "@mydevstudio/ui/input";
import { Label } from "@mydevstudio/ui/label";

import { editable, type FitnessAccess } from "./FitnessFrame";

export interface SetInputs {
  load: string;
  loadLabel: string;
  onChange?: (changes: { reps?: string; load?: string }) => void;
  reps: string;
  repsLabel: string;
}

export interface SetDetailProps extends FitnessAccess {
  context?: string;
  detail?: string;
  inputs?: SetInputs;
  mode: "entry" | "rest" | "logged";
  value: string;
}
export function SetDetail(props: SetDetailProps) {
  const { mode, context, value, detail, inputs, access } = props;
  if (access !== "read" && access !== "edit") return null;
  const change = editable(props) ? inputs?.onChange : undefined;
  return (
    <Card className="min-w-0 gap-sm wrap-anywhere" type="outline">
      {context && <p className="text-xs font-medium text-primary uppercase">{context}</p>}
      <p
        className="text-3xl leading-tight font-semibold tracking-tight tabular-nums"
        role={mode === "rest" ? "timer" : undefined}
      >
        {value}
      </p>
      {mode === "entry" && inputs && (
        <div className="grid min-w-0 grid-cols-2 gap-sm">
          {(["reps", "load"] as const).map((field) => (
            <Label className="grid min-w-0 gap-xs text-sm" key={field} unstyled>
              {field === "reps" ? inputs.repsLabel : inputs.loadLabel}
              <Input
                disabled={!change}
                min={0}
                onChange={(event) => change?.({ [field]: event.target.value })}
                required
                step={field === "reps" ? 1 : "any"}
                type="number"
                value={inputs[field]}
              />
            </Label>
          ))}
        </div>
      )}
      {detail && <p className="text-sm text-muted-foreground">{detail}</p>}
    </Card>
  );
}

export interface SetLogRowProps {
  detail: string;
  label: string;
  state: string;
}
export function SetLogRow({ label, detail, state }: SetLogRowProps) {
  return (
    <div className="flex min-w-0 flex-wrap items-center gap-sm py-sm text-sm">
      <span className="font-semibold">{label}</span>
      <span className="min-w-0 flex-1 text-muted-foreground wrap-anywhere">{detail}</span>
      <Badge variant="secondary">{state}</Badge>
    </div>
  );
}
