"use client";

import type { ReactNode } from "react";

import { cn } from "cn";
import { Check, ChevronsUpDown } from "lucide-react";

import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "../../overlays/dropdown-menu";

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
  return (
    <DropdownMenu defaultOpen={defaultOpen} onOpenChange={onOpenChange} open={open}>
      <DropdownMenuTrigger asChild>
        <button
          className={cn(
            "flex w-full min-w-0 cursor-pointer items-center gap-2 rounded-lg p-1.5 text-left outline-none transition-colors hover:bg-muted focus-visible:outline-2 focus-visible:outline-ring data-[state=open]:bg-muted",
            className,
          )}
          data-slot="team-switcher"
          type="button"
        >
          <span aria-hidden="true" className={logoTile}>
            {logo}
          </span>
          <span className="flex min-w-0 flex-1 flex-col">
            <span className="truncate text-sm leading-4 font-medium text-foreground">{name}</span>
            {plan ? (
              <span className="truncate text-xs leading-4 text-muted-foreground">{plan}</span>
            ) : null}
          </span>
          <ChevronsUpDown aria-hidden="true" className="size-4 shrink-0 text-muted-foreground" />
        </button>
      </DropdownMenuTrigger>
      <DropdownMenuContent align="start" className="min-w-60" side="bottom">
        {teams.length ? (
          <>
            <DropdownMenuLabel>Teams</DropdownMenuLabel>
            {teams.map((team) => (
              <DropdownMenuItem key={team.name} onSelect={team.onSelect}>
                <span className="flex min-w-0 items-center gap-2">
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
