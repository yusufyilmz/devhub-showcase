import { useState } from "react";

import type { Meta, StoryObj } from "@storybook/react-vite";

import type { AssistantTaskOptions } from "@internal/types";
import { profile } from "@internal/types";
import { PortfolioSources } from "@mydevstudio/ui/portfolio/controls";

import { AssistantFeedback, AssistantTools } from "./AssistantTools";

function Example() {
  const [task, setTask] = useState<AssistantTaskOptions | undefined>();
  return (
    <div className="grid max-w-3xl gap-md">
      <AssistantTools onChange={setTask} profile={profile} value={task} />
      <AssistantFeedback
        editorHref="/alex/edit"
        feedback={[
          {
            field: "summary",
            issue: "No audience supplied",
            needsInput: true,
            recommendation: "Describe who benefits from your work.",
          },
        ]}
      />
      <PortfolioSources
        compact
        sources={[
          { href: "/alex#projects", label: "Projects" },
          { href: "/alex#skills", label: "Skills" },
        ]}
      />
    </div>
  );
}
const meta = {
  component: Example,
  title: "PageForge/Portfolio/Assistant Tools",
} satisfies Meta<typeof Example>;
export default meta;
export const Default: StoryObj<typeof meta> = {};
