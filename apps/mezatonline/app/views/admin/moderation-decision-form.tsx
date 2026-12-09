"use client";

import { type ReactNode, useEffect, useRef, useState } from "react";
import { useFormStatus } from "react-dom";

import { Button } from "../../components/button";

export type ModerationDecision = {
  ariaLabel?: string;
  confirm: boolean;
  confirmBody?: string;
  confirmLabel?: string;
  disabled?: boolean;
  label: string;
  value: string;
  variant?: "default" | "destructive" | "outline";
};

function PendingStatus({ label }: { label: string }) {
  const { pending } = useFormStatus();
  return pending ? <p role="status">{label}</p> : null;
}

function DecisionButtons({
  decisions,
  fieldName,
  onChoose,
}: {
  decisions: ModerationDecision[];
  fieldName: string;
  onChoose: (value: string) => void;
}) {
  const { pending } = useFormStatus();
  return (
    <div className="flex flex-wrap gap-2">
      {decisions.map((decision) =>
        decision.confirm ? (
          <Button
            aria-label={decision.ariaLabel}
            disabled={pending || decision.disabled}
            key={decision.value}
            onClick={() => onChoose(decision.value)}
            type="button"
            value={decision.value}
            variant={decision.variant ?? "outline"}
          >
            {decision.label}
          </Button>
        ) : (
          <Button
            aria-label={decision.ariaLabel}
            disabled={pending || decision.disabled}
            key={decision.value}
            name={fieldName}
            type="submit"
            value={decision.value}
            variant={decision.variant ?? "default"}
          >
            {decision.label}
          </Button>
        ),
      )}
    </div>
  );
}

function ConfirmSubmit({
  decision,
  fieldName,
  pendingLabel,
}: {
  decision: ModerationDecision;
  fieldName: string;
  pendingLabel: string;
}) {
  const { pending } = useFormStatus();
  const ref = useRef<HTMLButtonElement>(null);
  useEffect(() => {
    ref.current?.focus();
  }, []);
  return (
    <Button
      disabled={pending}
      name={fieldName}
      ref={ref}
      type="submit"
      value={decision.value}
      variant={decision.variant === "default" ? "default" : "destructive"}
    >
      {pending ? pendingLabel : decision.confirmLabel}
    </Button>
  );
}

export function ModerationDecisionForm({
  action,
  ariaLabel,
  cancelLabel,
  children,
  confirmBody,
  decisions,
  fieldName,
  pendingLabel,
}: {
  action: (form: FormData) => Promise<void>;
  ariaLabel: string;
  cancelLabel: string;
  children: ReactNode;
  confirmBody: string;
  decisions: ModerationDecision[];
  fieldName: string;
  pendingLabel: string;
}) {
  const [chosen, setChosen] = useState<string | null>(null);
  const pendingDecision = decisions.find((decision) => decision.value === chosen);

  return (
    <form action={action} aria-label={ariaLabel} className="grid min-w-0 gap-3">
      {children}
      <PendingStatus label={pendingLabel} />
      {pendingDecision ? (
        <fieldset
          aria-label={pendingDecision.confirmLabel}
          className="grid gap-3 rounded-xl border bg-secondary/40 p-3"
        >
          <p className="text-sm leading-relaxed">{pendingDecision.confirmBody ?? confirmBody}</p>
          <div className="flex flex-wrap gap-2">
            <ConfirmSubmit
              decision={pendingDecision}
              fieldName={fieldName}
              pendingLabel={pendingLabel}
            />
            <Button onClick={() => setChosen(null)} type="button" variant="outline">
              {cancelLabel}
            </Button>
          </div>
        </fieldset>
      ) : (
        <DecisionButtons decisions={decisions} fieldName={fieldName} onChoose={setChosen} />
      )}
    </form>
  );
}
