"use client";

import { useState } from "react";

import { useMessages } from "@internal/config/i18n/react";
import { urls } from "@internal/config/urls";
import { draftStorage } from "@internal/pageforge/drafts";
import { cvPath, isPlaceholderUsername } from "@internal/types";
import {
  BookmarkIcon,
  BriefcaseIcon,
  ClipboardListIcon,
  CreditCardIcon,
  FoldersIcon,
  LayoutDashboardIcon,
  LinkedInIcon,
  MessageCircleIcon,
  PencilIcon,
  SettingsIcon,
} from "@mystudio/ui/icons";
import { ProfileMenu as ProfileMenuView } from "@mystudio/ui/profile-menu";

import { useUserStore } from "@/features/account/user-store";

import { useStudioRequest } from "../page-shell/studio-request-context";

export function ProfileMenuClient({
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
      useUserStore.getState().clearUser();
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
  };

  const handle = username && !isPlaceholderUsername(username) ? `@${username}` : undefined;

  return (
    <>
      <ProfileMenuView
        aria-label={labels.profileMenu}
        groups={[portfolio, jobs, billing]}
        handle={handle}
        initials={initials}
        name={labels.profile}
        signOut={{
          disabled: busy,
          label: busy ? labels.signingOut : labels.signOut,
          onSelect: signOut,
        }}
      />
      {failure ? <span role="alert">{failure}</span> : null}
    </>
  );
}
