"use client";
import { useId } from "react";

import { Button } from "@mydevstudio/ui/button";
import { Card } from "@mydevstudio/ui/card";
import { Label } from "@mydevstudio/ui/label";

import {
  type Completion,
  editable,
  FitnessCheck,
  FitnessFrame,
  type FitnessPanel,
} from "./FitnessFrame";

export interface MealSectionProps extends FitnessPanel {
  backToToday?: { label: string; onClick: () => void };
  items: readonly { id: string; title: string; detail?: string; checked: Completion }[];
  labels: { markEaten: string; undo: string; logged: string };
  logged: boolean;
  loggedDescription?: string;
  onItemChange?: (id: string, checked: boolean) => void;
  onLoggedChange?: (logged: boolean) => void;
}

export function MealSection(props: MealSectionProps) {
  const { items, logged, loggedDescription, labels, onItemChange, onLoggedChange, backToToday } =
    props;
  const id = useId();
  const actions = (
    <div className="grid min-w-0 gap-sm">
      <p
        className={logged && !loggedDescription ? "text-sm text-muted-foreground" : "sr-only"}
        role="status"
      >
        {logged ? labels.logged : ""}
      </p>
      <div className="flex flex-wrap gap-sm">
        <Button
          disabled={!editable(props) || !onLoggedChange}
          onClick={() => onLoggedChange?.(!logged)}
          type="button"
        >
          {logged ? labels.undo : labels.markEaten}
        </Button>
        {backToToday && (
          <Button
            disabled={props.pending}
            onClick={backToToday.onClick}
            type="button"
            variant="outline"
          >
            {backToToday.label}
          </Button>
        )}
      </div>
    </div>
  );
  return (
    <FitnessFrame
      actions={actions}
      empty={!items.length}
      panel={logged && loggedDescription ? { ...props, description: loggedDescription } : props}
    >
      <Card className="min-w-0" layout="plain">
        <ul className="divide-y divide-border">
          {items.map((item, index) => {
            const detailId = item.detail ? `${id}-quantity-${index}` : undefined;
            return (
              <li
                className="flex min-h-11 items-center justify-between gap-sm px-md py-sm font-medium @min-[56rem]:py-md"
                key={item.id}
              >
                {logged ? (
                  <span>{item.title}</span>
                ) : (
                  <Label className="flex min-w-0 flex-1 items-center gap-sm" unstyled>
                    <FitnessCheck
                      change={onItemChange}
                      checked={item.checked}
                      detailId={detailId}
                      host={props}
                      id={item.id}
                      label={item.title}
                    />
                    {item.title}
                  </Label>
                )}
                {item.detail && (
                  <span
                    className="min-w-0 max-w-1/2 text-end text-sm text-muted-foreground"
                    id={detailId}
                  >
                    {item.detail}
                  </span>
                )}
              </li>
            );
          })}
        </ul>
      </Card>
    </FitnessFrame>
  );
}
