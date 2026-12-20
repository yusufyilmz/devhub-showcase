"use client";
import { applyPortfolioTemplate, portfolioTemplates } from "@internal/config";
import { TemplatePicker as Templates } from "@mydevstudio/ui/portfolio/controls";

import { LayoutEditor } from "./layout-editor";
import type { PortfolioEditorProps } from "./types";

const templates = portfolioTemplates.map(({ id, name, description, example }) => ({
  description,
  href: `/portfolios/examples/${example}`,
  id,
  name,
}));

export function TemplatePicker({ profile, onChange }: PortfolioEditorProps) {
  return (
    <Templates
      onSelect={(id) => onChange(applyPortfolioTemplate(profile, id))}
      templates={templates}
    />
  );
}

export function PortfolioLayoutEditor(props: PortfolioEditorProps) {
  return <LayoutEditor {...props} templates={<TemplatePicker {...props} />} />;
}
