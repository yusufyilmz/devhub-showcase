"use client";

import { type ReactNode, useContext } from "react";

import { Check, ChevronsUpDown } from "lucide-react";

import { Button } from "../../actions/button";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "../../overlays/dropdown-menu";
import { cn } from "../../styles/cn";
import { navigationMenuShadow } from "../menu-styles";
import { SidebarCollapsedContext } from "./collapsed-context";

export type TeamSwitcherTeam = {
  name: string;
  plan?: ReactNode;
  logo: ReactNode;
  active?: boolean;
  onSelect?: () => void;
};

export type TeamSwitcherProps = {
  /** Current team name, shown on the trigger. */
  name: ReactNode;
  /** Plan or role line under the name, such as "Enterprise". */
  plan?: ReactNode;
  /** Logo tile for the current team. */
  logo: ReactNode;
  /** Teams the person can switch to. */
  teams?: TeamSwitcherTeam[];
  /** Extra menu items after the team list, such as "Add team". */
  children?: ReactNode;
  open?: boolean;
  defaultOpen?: boolean;
  onOpenChange?: (open: boolean) => void;
  className?: string;
};

const logoTile =
  "grid size-8 shrink-0 place-items-center rounded-lg bg-primary text-primary-foreground [&_svg]:size-4";

/** A trigger that shows the current team and opens a menu to switch between teams. */
export function TeamSwitcher({
  name,
  plan,
  logo,
  teams = [],
  children,
  open,
  defaultOpen,
  onOpenChange,
  className,
}: TeamSwitcherProps) {
  const collapsed = useContext(SidebarCollapsedContext);
  return (
    <DropdownMenu defaultOpen={defaultOpen} onOpenChange={onOpenChange} open={open}>
      <DropdownMenuTrigger asChild>
        <Button
          className={cn(
            "flex w-full min-w-0 cursor-pointer items-center gap-s rounded-lg min-h-12 px-s text-left transition-colors motion-duration-fast hover:bg-muted focus-visible:outline-2 focus-visible:outline-solid focus-visible:outline-ring data-[state=open]:bg-muted",
            collapsed && "justify-center px-0",
            className,
          )}
          data-slot="team-switcher"
          type="button"
          unstyled
        >
          <span aria-hidden="true" className={logoTile}>
            {logo}
          </span>
          <span className={collapsed ? "sr-only" : "flex min-w-0 flex-1 flex-col gap-0.5"}>
            <span className="truncate text-sm leading-4.5 font-medium text-foreground">{name}</span>
            {plan && !collapsed ? (
              <span className="truncate text-xs leading-4 text-muted-foreground">{plan}</span>
            ) : null}
          </span>
          {!collapsed && (
            <ChevronsUpDown aria-hidden="true" className="size-4 shrink-0 text-muted-foreground" />
          )}
        </Button>
      </DropdownMenuTrigger>
      <DropdownMenuContent
        align="start"
        className={cn("min-w-60 rounded-xl", navigationMenuShadow)}
        side="bottom"
      >
        {teams.length ? (
          <>
            <DropdownMenuLabel>Teams</DropdownMenuLabel>
            {teams.map((team) => (
              <DropdownMenuItem key={team.name} onSelect={team.onSelect}>
                <span className="flex min-w-0 items-center gap-s">
                  <span
                    aria-hidden="true"
                    className={cn(logoTile, "size-6 rounded-md [&_svg]:size-3.5")}
                  >
                    {team.logo}
                  </span>
                  <span className="flex min-w-0 flex-1 flex-col">
                    <span className="truncate text-sm leading-4">{team.name}</span>
                    {team.plan ? (
                      <span className="truncate text-xs leading-4 text-muted-foreground">
                        {team.plan}
                      </span>
                    ) : null}
                  </span>
                  {team.active ? <Check aria-label="Current team" className="size-4" /> : null}
                </span>
              </DropdownMenuItem>
            ))}
            {children ? <DropdownMenuSeparator /> : null}
          </>
        ) : null}
        {children}
      </DropdownMenuContent>
    </DropdownMenu>
  );
}
