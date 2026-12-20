import { PageHeader } from "../../layout/header/PageHeader";
import { ThemeToggle } from "../../navigation/theme-toggle";
import { headerLabels } from "./labels";
import type { StudioHeaderProps } from "./types";

export function StudioHeader({
  homeHref: home = "/",
  labels,
  companionLabels,
  links = [],
  search,
  tools,
}: StudioHeaderProps) {
  const copy = { ...headerLabels, ...labels };
  return (
    <PageHeader
      actions={tools}
      context="studio"
      home={home}
      links={links}
      menuLabel={copy.navigation}
      navigationLabel={copy.navigation}
      search={search}
      settings={
        <ThemeToggle
          companionLabels={companionLabels}
          labels={{ dark: copy.switchToDark, light: copy.switchToLight }}
        />
      }
    />
  );
}
