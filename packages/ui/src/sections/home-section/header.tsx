import { StudioButton } from "../../buttons/studio-button";
import { Brand, Header } from "../../navigation";
import { ThemeToggle } from "../../theme";
import type { HomeHeaderOptions } from "./types";

const links = [
  { href: "#examples", label: "Examples" },
  { href: "#features", label: "Why MyDevStudio" },
  { href: "#how-it-works", label: "How it works" },
  { href: "#pricing", label: "Plans" },
  { href: "#questions", label: "Questions" },
] as const;

export function HomeHeader({ action, accountMenu }: HomeHeaderOptions) {
  return (
    <Header
      actions={
        <>
          <StudioButton
            className={action.signedIn && accountMenu ? "@max-[760px]:hidden" : undefined}
            href={action.href}
            size="sm"
            variant="outline"
          >
            {action.signedIn ? "My studio" : "Sign in"} <span aria-hidden="true">↗</span>
          </StudioButton>
          {(!action.signedIn || !accountMenu) && (
            <div className="@max-[760px]:hidden">
              <ThemeToggle />
            </div>
          )}
          {accountMenu}
        </>
      }
      brand={<Brand />}
      links={links}
    />
  );
}
