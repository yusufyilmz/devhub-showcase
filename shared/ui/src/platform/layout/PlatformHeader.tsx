import { ArrowUpRight } from "lucide-react";

import { Button } from "../../actions/button";
import { PageHeader } from "../../layout/header/PageHeader";
import { ThemeToggle } from "../../navigation/theme-toggle";
import { headerLabels } from "./labels";
import type { PlatformHeaderProps } from "./types";

export function PlatformHeader({
  action,
  accountMenu,
  headerLanguage,
  links = [],
  homeHref: home = "/",
  labels,
  companionLabels,
}: PlatformHeaderProps) {
  const copy = { ...headerLabels, ...labels };
  return (
    <PageHeader
      actions={
        <>
          {action && (
            <Button
              className={accountMenu ? "max-md:hidden" : undefined}
              href={action.href}
              size="lg"
              variant="outline"
            >
              {action.signedIn ? copy.myStudio : copy.signIn}
              <ArrowUpRight aria-hidden="true" size={14} />
            </Button>
          )}
          {accountMenu}
        </>
      }
      context="public"
      home={home}
      links={links}
      menuLabel={copy.menu}
      navigationLabel={copy.navigation}
      settings={
        <>
          {headerLanguage && <div className="hidden md:block">{headerLanguage}</div>}
          <ThemeToggle
            companionLabels={companionLabels}
            labels={{ dark: copy.switchToDark, light: copy.switchToLight }}
          />
        </>
      }
    />
  );
}
