"use client";

import { useState } from "react";

import { urls } from "@shared/config/urls";
import { useMessages } from "@shared/i18n/react";
import { draftStorage } from "@shared/runtime/storage";
import { useStudioRequest } from "@shared/runtime/studio";
import { useUserConfigStore } from "@shared/runtime/user";
import { cvPath, isPlaceholderUsername } from "@shared/types";
import {
  BookmarkIcon,
  BriefcaseIcon,
  ChatIcon,
  ClipboardListIcon,
  CreditCardIcon,
  DashboardIcon,
  EditIcon,
  FoldersIcon,
  LinkedInIcon,
  SettingsIcon,
} from "@shared/ui_old/icons";
import { type ProfileMenuGroup, ProfileMenu as ProfileMenuView } from "@shared/ui_old/profile-menu";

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

  const portfolio: ProfileMenuGroup = {
    id: "portfolio",
    items: [
      ...(username && !isPlaceholderUsername(username)
        ? [{ href: cvPath(username), icon: FoldersIcon, label: labels.myPortfolio }]
        : []),
      { href: studioHref, icon: EditIcon, label: labels.editProfile },
      { href: "/studio/chat", icon: ChatIcon, label: labels.studioAssistant },
      { href: "/studio/calendar", icon: ClipboardListIcon, label: labels.calendar },
      ...(canManagePortfolios
        ? [{ href: "/studio/portfolios", icon: FoldersIcon, label: labels.managePortfolios }]
        : []),
      ...(canAccessTrello
        ? [{ href: "/studio/trello", icon: DashboardIcon, label: labels.trello }]
        : []),
    ],
    label: labels.portfolio,
  };
  const jobs: ProfileMenuGroup = {
    id: "jobs",
    items: [
      ...jobLinks,
      ...(canImportLinkedInAlerts
        ? [{ href: "/studio/jobs?tab=linkedin", icon: LinkedInIcon, label: labels.linkedIn }]
        : []),
    ],
    label: labels.jobs,
  };
  const billing: ProfileMenuGroup = {
    id: "billing",
    items: [{ href: "/studio/billing", icon: CreditCardIcon, label: labels.plan }],
  };

  return (
    <ProfileMenuView
      failure={failure}
      groups={[portfolio, jobs, billing]}
      initials={initials}
      menuLabel={labels.profileMenu}
      signOut={{
        busy,
        label: labels.signOut,
        onSignOut: () => {
          signOut();
        },
        pendingLabel: labels.signingOut,
      }}
      subtitle={username && !isPlaceholderUsername(username) ? `@${username}` : undefined}
      title={labels.profile}
    />
  );
}
