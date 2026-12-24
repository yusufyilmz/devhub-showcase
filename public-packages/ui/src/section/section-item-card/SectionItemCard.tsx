"use client";

import "../section-views.css";

import { ChevronDown } from "lucide-react";

import { Card } from "../../cards/card";
import type { SectionItemCardOptions } from "../types";

export function SectionItemCard({ item, accordion = false, defaultOpen }: SectionItemCardOptions) {
  const content = accordion ? (
    <details open={defaultOpen}>
      <summary>
        {item.title}
        <ChevronDown aria-hidden="true" size={16} />
      </summary>
      <div>{item.content}</div>
    </details>
  ) : (
    <>
      <h3>{item.title}</h3>
      {item.content}
    </>
  );

  return (
    <Card
      className={accordion ? "section-disclosure-card" : "section-item-card block!"}
      interaction={accordion ? "static" : "lift"}
      layout="custom"
    >
      {content}
    </Card>
  );
}
