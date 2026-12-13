import { getMessages } from "@shared/i18n";

import { PageHeader } from "../../layout/header/PageHeader";
import { ThemeToggle } from "../../navigation/theme-toggle";
import type { StudioHeaderProps } from "./types";

export function StudioHeader({ locale = "en", links = [], search, tools }: StudioHeaderProps) {
  const {
    studio: { shell },
    home: { homeHeader },
  } = getMessages(locale);
  const home = locale === "tr" ? "/tr" : "/";
  return (
    <PageHeader
      actions={tools}
      context="studio"
      home={home}
      links={[
        { href: "/studio", label: shell.workspace },
        ...links,
        { href: `${home}#examples`, label: shell.examples },
        { href: `${home}#questions`, label: shell.help },
      ]}
      menuLabel={shell.navigation}
      navigationLabel={shell.navigation}
      search={search}
      settings={
        <ThemeToggle labels={{ dark: homeHeader.switchToDark, light: homeHeader.switchToLight }} />
      }
    />
  );
}
