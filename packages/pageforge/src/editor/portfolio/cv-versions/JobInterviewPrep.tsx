"use client";

import { useEffect, useRef, useState } from "react";

import type { PortfolioProfile, suggestCvEvidence } from "@internal/types";
import { JobInterviewPrep as InterviewPrepView } from "@mydevstudio/ui/portfolio";

import type { InterviewPrep, RequestInterviewPrep } from "./types";

export function JobInterviewPrep({
  choices,
  job,
  profile,
  request,
}: {
  choices: ReturnType<typeof suggestCvEvidence>;
  job: string;
  profile: PortfolioProfile;
  request: RequestInterviewPrep;
}) {
  const [prep, setPrep] = useState<InterviewPrep>();
  const [error, setError] = useState("");
  const [pending, setPending] = useState(false);
  const active = useRef<AbortController | null>(null);
  useEffect(() => () => active.current?.abort(), []);

  async function generate() {
    if (active.current) return;
    const controller = new AbortController();
    active.current = controller;
    setPending(true);
    setError("");
    setPrep(undefined);
    try {
      const evidence = choices.map((choice) => {
        const facts =
          choice.field === "experiences"
            ? (profile.experiences.find((item) => item.id === choice.id)?.achievements ?? [])
            : [profile.projects.find((item) => item.id === choice.id)?.description ?? ""];
        return {
          facts: facts.slice(0, 8).map((fact) => fact.slice(0, 500)),
          title: choice.title.slice(0, 400),
        };
      });
      setPrep(await request({ evidence, job }, controller.signal));
    } catch (failure) {
      if (!controller.signal.aborted)
        setError(failure instanceof Error ? failure.message : "Interview prep is unavailable.");
    } finally {
      active.current = null;
      if (!controller.signal.aborted) setPending(false);
    }
  }

  return (
    <InterviewPrepView
      error={error}
      onGenerate={generate}
      overLimit={choices.length > 10}
      pending={pending}
      prep={prep}
    />
  );
}
