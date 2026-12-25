"use client";

import "./appearance-options.css";

import { type ReactNode, useRef } from "react";

import { ScrollProcess } from "../../../effects/scroll";
import { Typography } from "../../../typography/typography";
import { useAppearanceText } from "../../providers/labels/appearance-config-context";

export type AppearanceStep = { id: string; title: string; icon: ReactNode; media: ReactNode };

/** The settings groups: an orbit, a sidebar process, or plain sections under tabs. */
export function AppearanceSteps({
  steps,
  navigation,
  query,
  label,
}: {
  steps: AppearanceStep[];
  navigation: "sidebar" | "orbit" | "plain";
  query: string;
  label: string;
}) {
  const text = useAppearanceText();
  const orbitContainer = useRef<HTMLDivElement>(null);
  if (navigation === "plain")
    return steps.map(({ id, media, title }) => (
      <section className="grid min-w-0 gap-sm" key={id}>
        {query && (
          <Typography as="h3" variant="inherit">
            {title}
          </Typography>
        )}
        {media}
      </section>
    ));
  if (navigation === "orbit" && steps.length > 0)
    return (
      <div className="appearance-orbit" key={query} ref={orbitContainer}>
        <ScrollProcess
          container={orbitContainer}
          getStepLabel={(index, count) =>
            text.categoryStep.replace("{index}", `${index}`).replace("{count}", `${count}`)
          }
          label={label}
          pinnedQuery="(min-width: 30rem) and (min-height: 30rem)"
          steps={steps}
          variant="continuous-orbit"
        />
      </div>
    );
  return <ScrollProcess key={query} label={label} steps={steps} variant="sidebar" />;
}
