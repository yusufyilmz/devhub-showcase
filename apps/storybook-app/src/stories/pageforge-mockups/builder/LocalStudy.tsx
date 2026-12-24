import { type ReactNode, useEffect, useState } from "react";

import { openDraft } from "./local-draft";

export type Autosave<T> = {
  initial?: T;
  save: (snapshot: T) => void;
};

// Only the interactive entry stories opt in. Scripted examples keep their fixtures.
export function LocalStudy<T>({
  name,
  validate,
  children,
}: {
  name: string;
  validate: (data: unknown) => data is T;
  children: (draft: Autosave<T>) => ReactNode;
}) {
  const [draft, setDraft] = useState<Autosave<T>>();
  const [warning, setWarning] = useState("");
  useEffect(() => {
    let mounted = true;
    let change = 0;
    openDraft(`pageforge:storybook:${name}`, validate).then(
      (store) => {
        if (!mounted) return;
        setDraft({
          initial: store.initial,
          save(snapshot) {
            const current = ++change;
            store.save(snapshot).then(
              () => {
                if (mounted && change === current) setWarning("");
              },
              () => {
                if (mounted && change === current)
                  setWarning(
                    "Changes could not be saved in this browser. Check storage space or another open tab before reloading.",
                  );
              },
            );
          },
        });
      },
      () => {
        if (!mounted) return;
        setWarning("Could not load the saved draft. This temporary session will not overwrite it.");
        setDraft({ save: () => undefined });
      },
    );
    return () => {
      mounted = false;
    };
  }, [name, validate]);
  if (!draft) return <p role="status">Opening draft…</p>;
  return (
    <div data-local-draft={draft.initial ? "restored" : "new"}>
      {warning && (
        <p
          className="fixed inset-x-0 bottom-0 z-50 bg-destructive p-sm text-center text-sm text-destructive-foreground"
          role="alert"
        >
          {warning}
        </p>
      )}
      {children(draft)}
    </div>
  );
}
