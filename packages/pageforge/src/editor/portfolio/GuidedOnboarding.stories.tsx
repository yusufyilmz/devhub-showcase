import { useState } from "react";

import type { Meta, StoryObj } from "@storybook/react-vite";

import { portfolioTypes, profile } from "@internal/types";
import { ProfileFields } from "@mystudio/ui/cv-fields";
import {
  GuidedOnboarding,
  SetupNavigation,
  type SetupStage,
  setupStages,
} from "@mystudio/ui/portfolio-controls";

function Example() {
  const [draft, setDraft] = useState({ ...profile, name: "Alex Demo" });
  const [step, setStep] = useState<SetupStage | "done">("work");
  const reached = setupStages.findIndex(({ id }) => id === step);
  const details = () => setStep("details");
  if (step === "work" || step === "layout" || step === "start")
    return (
      <GuidedOnboarding
        managed={false}
        onChange={(portfolioType) => setDraft((current) => ({ ...current, portfolioType }))}
        onContinue={details}
        onGoogleImport={details}
        onImport={details}
        onStartStep={setStep}
        options={portfolioTypes}
        reached={reached}
        startStep={step}
        value={draft.portfolioType ?? "engineer"}
      />
    );
  return (
    <>
      {step !== "done" && (
        <SetupNavigation
          canReview
          onImport={details}
          onManual={details}
          onOpen={setStep}
          onStep={setStep}
          reached={reached}
          step={step}
        />
      )}
      <ProfileFields
        onChange={(key, value) => setDraft((current) => ({ ...current, [key]: value }))}
        value={draft}
      />
    </>
  );
}
const meta = {
  component: Example,
  title: "PageForge/Portfolio/Guided Onboarding",
} satisfies Meta<typeof Example>;
export default meta;
export const Default: StoryObj<typeof meta> = {};
