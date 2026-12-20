"use client";
import type { ReactNode } from "react";

import { getPortfolioCopy, portfolioTypes } from "@internal/types";
import {
  LayoutEditor as LayoutControls,
  PortfolioFooterEditor,
} from "@mydevstudio/ui/portfolio/controls";

import type { PortfolioEditorProps } from "../types";

export function LayoutEditor({
  profile,
  onChange,
  templates,
}: PortfolioEditorProps & { templates?: ReactNode }) {
  const footer = profile.footer ?? {};
  const links = footer.links ?? [];
  return (
    <div className="grid min-w-0 gap-md">
      <LayoutControls
        onChange={(portfolioType) => onChange({ ...profile, portfolioType })}
        options={portfolioTypes}
        value={profile.portfolioType ?? "engineer"}
      >
        {templates}
      </LayoutControls>
      <PortfolioFooterEditor
        description={footer.description ?? ""}
        links={links}
        maxLinks={6}
        onAddLink={() =>
          onChange({
            ...profile,
            footer: {
              ...footer,
              links: [...links, { href: "", id: crypto.randomUUID(), label: "" }],
            },
          })
        }
        onDescriptionChange={(description) =>
          onChange({ ...profile, footer: { ...footer, description } })
        }
        onLinksChange={(links) => onChange({ ...profile, footer: { ...footer, links } })}
        placeholder={getPortfolioCopy(profile.portfolioLanguage).footer}
      />
    </div>
  );
}
