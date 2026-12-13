"use client";

import { useId } from "react";

import { Button } from "../../../actions/button";
import { Checkbox } from "../../../forms/checkbox/checkbox";
import { Label } from "../../../forms/label";
import { SectionHeading } from "../../../typography";
import { SectionFrame } from "../../section/section-frame";

export interface MealSectionProps {
  backToToday?: { label: string; onClick: () => void };
  description?: string;
  eyebrow?: string;
  items: readonly { id: string; title: string; detail?: string; checked: boolean }[];
  labels: { markEaten: string; undo: string; logged: string };
  logged: boolean;
  loggedDescription?: string;
  onItemChange: (id: string, checked: boolean) => void;
  onLoggedChange: (logged: boolean) => void;
  title: string;
}

export function MealSection({
  backToToday,
  title,
  description,
  eyebrow,
  items,
  logged,
  loggedDescription,
  labels,
  onItemChange,
  onLoggedChange,
}: MealSectionProps) {
  const headingId = useId();

  return (
    <SectionFrame
      className="@container"
      context="composed"
      labelledBy={headingId}
      layout={logged ? "logged" : "checklist"}
      sectionType="meal"
    >
      <div className="grid min-w-0 items-start gap-5 px-4 py-7 @min-[64rem]:grid-cols-[minmax(0,25.5rem)_minmax(0,1fr)] @min-[64rem]:grid-rows-[min-content_1fr] @min-[64rem]:gap-x-16 @min-[64rem]:gap-y-6 @min-[64rem]:px-[72px] @min-[64rem]:py-11">
        <SectionHeading
          className="@min-[64rem]:col-start-1 @min-[64rem]:row-start-1 [&>.eyebrow]:tracking-normal [&_h2]:text-[42px] [&_h2]:leading-[1.15]"
          description={logged ? (loggedDescription ?? description) : description}
          eyebrow={eyebrow}
          id={headingId}
          level={2}
          title={title}
        />
        {items.length > 0 && (
          <ul className="m-0 min-w-0 list-none divide-y divide-border rounded-xl border border-border bg-card p-0 @min-[64rem]:col-start-2 @min-[64rem]:row-span-2 @min-[64rem]:row-start-1">
            {items.map((item, index) => {
              const controlId = `${headingId}-item-${index}`;
              const quantityId = item.detail ? `${headingId}-quantity-${index}` : undefined;
              return (
                <li
                  className="flex min-h-11 min-w-0 items-center justify-between gap-sm px-4 py-3.5 text-base font-medium leading-[1.375] @min-[64rem]:px-[22px] @min-[64rem]:py-[18px]"
                  key={item.id}
                >
                  {logged ? (
                    <span className="min-w-0 wrap-anywhere">{item.title}</span>
                  ) : (
                    <Label
                      className="flex min-w-0 flex-1 items-center gap-sm"
                      htmlFor={controlId}
                      unstyled
                    >
                      <Checkbox
                        aria-describedby={quantityId}
                        checked={item.checked}
                        id={controlId}
                        onCheckedChange={(checked) => onItemChange(item.id, checked === true)}
                      />
                      <span className="min-w-0 wrap-anywhere">{item.title}</span>
                    </Label>
                  )}
                  {item.detail && (
                    <span
                      className="max-w-[50%] min-w-0 text-end text-sm text-muted-foreground wrap-anywhere"
                      id={quantityId}
                    >
                      {item.detail}
                    </span>
                  )}
                </li>
              );
            })}
          </ul>
        )}
        <div className="grid min-w-0 gap-xs @min-[64rem]:col-start-1 @min-[64rem]:row-start-2">
          <p
            className={
              logged && !loggedDescription ? "m-0 text-sm text-muted-foreground" : "sr-only"
            }
            role="status"
          >
            {logged ? labels.logged : ""}
          </p>
          <div className="flex min-w-0 flex-wrap items-center gap-2">
            <Button
              className="min-h-11 @min-[64rem]:min-h-0"
              onClick={() => onLoggedChange(!logged)}
              size="sm"
              type="button"
            >
              {logged ? labels.undo : labels.markEaten}
            </Button>
            {backToToday && (
              <Button
                className="min-h-11 @min-[64rem]:min-h-0"
                onClick={backToToday.onClick}
                size="sm"
                type="button"
                variant="outline"
              >
                {backToToday.label}
              </Button>
            )}
          </div>
        </div>
      </div>
    </SectionFrame>
  );
}
