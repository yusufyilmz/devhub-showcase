"use client";

import { ChevronDown } from "lucide-react";

import { Button } from "../../actions/button";
import { Card } from "../../cards";
import type { SectionItemCardOptions } from "./types";

export function SectionItemCard({
  item,
  type,
  surface = "semantic",
  accordion = false,
  defaultOpen,
}: SectionItemCardOptions) {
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

  switch (type) {
    case "reveal":
      return (
        <Card reveal={{ heading: <h3>{item.title}</h3>, title: item.title }}>{item.content}</Card>
      );
    case "content":
      return <Card contentOptions={{ title: item.title }}>{item.content}</Card>;
    case "variants":
      return <Card variant="default">{content}</Card>;
    case "appearance":
      return (
        <Card appearance="default" surface={surface}>
          {content}
        </Card>
      );
    case "hover":
      return (
        <Card
          hoverCard={{
            trigger: (
              <Button type="button" variant="outline">
                {item.title}
              </Button>
            ),
          }}
        >
          {item.content}
        </Card>
      );
    default:
      return (
        <Card
          animated={type === "animated"}
          className={accordion ? "section-disclosure-card" : "section-item-card"}
          interaction={accordion ? "static" : "lift"}
          layout="plain"
          surface={surface}
          withTilt={type === "tilt"}
        >
          {content}
        </Card>
      );
  }
}
