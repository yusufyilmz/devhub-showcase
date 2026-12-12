"use client";

import { type ReactNode, useId } from "react";

import { StudioButton } from "../../../actions/studio-button";
import { Input } from "../../../forms/input/input";
import { Label } from "../../../forms/label";
import { HeroBlock } from "./hero-section/HeroBlock";

type HeroCopy = { title: string; description?: string };
type HeroFact = { id: string; label: string; value: string };
export type HeroLayoutsProps =
  | (HeroCopy & { layout: "split-image"; artwork: ReactNode; actions?: ReactNode })
  | (HeroCopy & { layout: "editorial"; facts: readonly HeroFact[] })
  | (HeroCopy & { layout: "photography"; artwork: ReactNode })
  | (HeroCopy & {
      layout: "countdown";
      counters: readonly HeroFact[];
      emailLabel: string;
      placeholder: string;
      buttonLabel: string;
      onSubscribe: (email: string) => void;
    });
export function HeroLayouts(props: HeroLayoutsProps) {
  const headingId = useId();
  if (props.layout === "split-image")
    return (
      <HeroBlock
        actions={props.actions}
        description={props.description}
        headingId={headingId}
        headingLevel="h2"
        title={props.title}
        visual={props.artwork}
      />
    );
  if (props.layout === "photography")
    return (
      <section aria-labelledby={headingId} className="@container bg-background text-foreground">
        <figure className="m-0">
          <div className="aspect-[375/430] overflow-hidden [&>*]:size-full [&_img]:object-cover @min-[42rem]:aspect-[1440/760]">
            {props.artwork}
          </div>
          <figcaption className="grid gap-1 px-5 py-5 @min-[42rem]:px-20">
            <h2 className="text-xl font-semibold" id={headingId}>
              {props.title}
            </h2>
            <p className="text-sm text-muted-foreground">{props.description}</p>
          </figcaption>
        </figure>
      </section>
    );
  return (
    <section aria-labelledby={headingId} className="@container bg-background text-foreground">
      <div className="mx-auto grid max-w-[90rem] gap-7 px-5 py-10 @min-[54rem]:gap-10 @min-[54rem]:px-20 @min-[54rem]:py-16">
        <h2
          className="m-0 max-w-[16ch] text-[clamp(2.5rem,6.8cqi,6rem)] leading-[1.03] font-semibold tracking-tight"
          id={headingId}
        >
          {props.title}
        </h2>
        {props.description && (
          <p className="max-w-prose text-lg text-muted-foreground">{props.description}</p>
        )}
        <dl className="flex flex-wrap gap-6 border-t border-border pt-5 @min-[42rem]:gap-12">
          {(props.layout === "countdown" ? props.counters : props.facts).map((f) => (
            <div className="flex flex-col gap-1" key={f.id}>
              <dt className="text-sm text-muted-foreground">{f.label}</dt>
              <dd
                className={
                  props.layout === "countdown"
                    ? "order-first font-mono text-4xl tabular-nums"
                    : "font-medium"
                }
              >
                {f.value}
              </dd>
            </div>
          ))}
        </dl>
        {props.layout === "countdown" && (
          <form
            className="flex max-w-lg flex-wrap items-end gap-2"
            onSubmit={(event) => {
              event.preventDefault();
              const email = new FormData(event.currentTarget).get("email");
              if (typeof email === "string") props.onSubscribe(email);
            }}
          >
            <Label className="min-w-[10ch] flex-1" unstyled>
              <span className="sr-only">{props.emailLabel}</span>
              <Input
                autoComplete="email"
                name="email"
                placeholder={props.placeholder}
                required
                type="email"
              />
            </Label>
            <StudioButton type="submit">{props.buttonLabel}</StudioButton>
          </form>
        )}
      </div>
    </section>
  );
}
