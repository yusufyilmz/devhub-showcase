"use client";

import { Fragment, useState } from "react";

import { urls } from "@shared/config/urls";
import { useMessages } from "@shared/i18n/react";
import { draftStorage } from "@shared/runtime/storage";
import { useStudioRequest } from "@shared/runtime/studio";
import { useUserConfigStore } from "@shared/runtime/user";
import { cvPath, isPlaceholderUsername } from "@shared/types";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuGroup,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@shared/ui/dropdown-menu";
import {
  BookmarkIcon,
  BriefcaseIcon,
  ClipboardListIcon,
  CreditCardIcon,
  FoldersIcon,
  LayoutDashboardIcon,
  LinkedInIcon,
  LogOutIcon,
  MessageCircleIcon,
  PencilIcon,
  SettingsIcon,
} from "@shared/ui/icons";
import { ProfileMenu as ProfileMenuView } from "@shared/ui/profile-menu";
import { UserMenuTrigger } from "@shared/ui/user-menu-trigger";

export function ProfileMenu({
  canAccessTrello,
  canImportLinkedInAlerts,
  canManagePortfolios,
  initials,
  protectDraft,
  studioHref,
  username,
}: {
  canAccessTrello: boolean;
  canImportLinkedInAlerts: boolean;
  canManagePortfolios: boolean;
  initials: string;
  protectDraft: boolean;
  studioHref: string;
  username?: string;
}) {
  const labels = useMessages().studio.menu;
  const jobLinks = [
    { href: "/studio/jobs", icon: BriefcaseIcon, label: labels.jobHunter },
    { href: "/studio/jobs?tab=saved", icon: BookmarkIcon, label: labels.savedJobs },
    { href: "/studio/jobs?tab=applications", icon: ClipboardListIcon, label: labels.applications },
    { href: "/studio/jobs?tab=settings", icon: SettingsIcon, label: labels.jobSettings },
  ];
  const request = useStudioRequest();
  const [busy, setBusy] = useState(false);
  const [failure, setFailure] = useState("");

  async function signOut() {
    if (busy || (protectDraft && !window.confirm(labels.signOutConfirm))) return;
    setBusy(true);
    setFailure("");
    try {
      const response = await request(urls.auth.session(), { method: "DELETE" });
      if (!response.ok) throw new Error("Could not sign out.");
      draftStorage.clear();
      useUserConfigStore.getState().clearUser();
      window.location.assign("/login");
    } catch {
      setFailure(labels.signOutError);
      setBusy(false);
    }
  }

  const portfolio = {
    id: "portfolio",
    items: [
      ...(username && !isPlaceholderUsername(username)
        ? [{ href: cvPath(username), icon: FoldersIcon, label: labels.myPortfolio }]
        : []),
      { href: studioHref, icon: PencilIcon, label: labels.editProfile },
      { href: "/studio/chat", icon: MessageCircleIcon, label: labels.studioAssistant },
      { href: "/studio/calendar", icon: ClipboardListIcon, label: labels.calendar },
      ...(canManagePortfolios
        ? [{ href: "/studio/portfolios", icon: FoldersIcon, label: labels.managePortfolios }]
        : []),
      ...(canAccessTrello
        ? [{ href: "/studio/trello", icon: LayoutDashboardIcon, label: labels.trello }]
        : []),
    ],
    label: labels.portfolio,
  };
  const jobs = {
    id: "jobs",
    items: [
      ...jobLinks,
      ...(canImportLinkedInAlerts
        ? [{ href: "/studio/jobs?tab=linkedin", icon: LinkedInIcon, label: labels.linkedIn }]
        : []),
    ],
    label: labels.jobs,
  };
  const billing = {
    id: "billing",
    items: [{ href: "/studio/billing", icon: CreditCardIcon, label: labels.plan }],
    label: undefined,
  };

  const handle = username && !isPlaceholderUsername(username) ? `@${username}` : undefined;

  return (
    <>
      <DropdownMenu>
        <DropdownMenuTrigger asChild>
          <UserMenuTrigger
            aria-label={labels.profileMenu}
            className="size-10 shrink-0 justify-center p-0"
            initials={initials}
            layout="compact"
            name={labels.profile}
          />
        </DropdownMenuTrigger>
        <DropdownMenuContent
          align="end"
          className="max-w-[calc(100vw-1.5rem)] border-none bg-transparent p-0 shadow-none"
          collisionPadding={12}
          sideOffset={10}
        >
          <ProfileMenuView
            aria-label={labels.profileMenu}
            footer={
              <>
                <DropdownMenuSeparator />
                <DropdownMenuItem
                  destructive
                  disabled={busy}
                  icon={<LogOutIcon aria-hidden="true" />}
                  onSelect={signOut}
                >
                  {busy ? labels.signingOut : labels.signOut}
                </DropdownMenuItem>
              </>
            }
            handle={handle}
            initials={initials}
            name={labels.profile}
            role="group"
          >
            {[portfolio, jobs, billing].map((group, index) => (
              <Fragment key={group.id}>
                {index > 0 && <DropdownMenuSeparator />}
                <DropdownMenuGroup>
                  {group.label && <DropdownMenuLabel>{group.label}</DropdownMenuLabel>}
                  {group.items.map(({ href, icon: Icon, label }) => (
                    <DropdownMenuItem asChild key={href}>
                      <a href={href}>
                        <Icon aria-hidden="true" />
                        {label}
                      </a>
                    </DropdownMenuItem>
                  ))}
                </DropdownMenuGroup>
              </Fragment>
            ))}
          </ProfileMenuView>
        </DropdownMenuContent>
      </DropdownMenu>
      {failure ? <span role="alert">{failure}</span> : null}
    </>
  );
}
