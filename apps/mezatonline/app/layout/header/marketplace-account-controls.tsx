"use client";

import { useRef } from "react";

import { isMemberUsername } from "@shared/mezatonline-lib/services/marketplace";
import { DropdownMenuItem } from "@shared/ui/dropdown-menu";
import { Input } from "@shared/ui/input";
import { Bookmark, Gavel, LogOut, Settings, ShieldCheck, Store, UserRound } from "lucide-react";

import type { Locale, Messages } from "@mezatonline/i18n";

import { DecorativeIcon } from "../../components/decorative-icon";
import type { SignOutAction } from "../../views/types/form-actions";
import { ProfileMenu, type ProfileMenuGroup } from "./profile-menu";

function initialsFromEmail(email: string | undefined) {
  const local = email?.split("@")[0]?.replace(/[^a-zA-Z0-9]/g, "") ?? "";
  const letters = (local.slice(0, 2) || "ME").toUpperCase();
  return letters;
}

export function MarketplaceAccountControls({
  email,
  locale,
  messages,
  reviewCatalog = false,
  reviewSellers = false,
  signOut,
  username,
}: {
  email?: string;
  locale: Locale;
  messages: Messages;
  reviewCatalog?: boolean;
  reviewSellers?: boolean;
  signOut: SignOutAction;
  username?: string | null;
}) {
  const form = useRef<HTMLFormElement>(null);
  const home = `/${locale}`;
  const validUsername = username && isMemberUsername(username) ? username : null;
  const publicStore = validUsername
    ? `${home}/${validUsername}`
    : `${home}/profile#profile-settings`;
  const account: ProfileMenuGroup = {
    id: "account",
    items: [
      { href: publicStore, icon: Store, label: messages.accountDashboard.myStore },
      { href: `${home}/profile`, icon: UserRound, label: messages.accountDashboard.title },
      { href: `${home}/account/items`, icon: Gavel, label: messages.accountDashboard.manageItems },
      {
        href: `${home}/account/auctions`,
        icon: Gavel,
        label: messages.accountDashboard.myAuctions,
      },
      {
        href: `${home}/profile#saved-auctions`,
        icon: Bookmark,
        label: messages.marketplaceSaves.auction.title,
      },
      {
        href: `${home}/profile#watched-auctions`,
        icon: Bookmark,
        label: messages.marketplaceSaves.watch.title,
      },
      {
        href: `${home}/profile#purchases`,
        icon: UserRound,
        label: messages.accountDashboard.purchases,
      },
      {
        href: `${home}/profile#profile-settings`,
        icon: Settings,
        label: messages.accountDashboard.optionalSettings,
      },
    ],
    label: messages.accountDashboard.title,
  };
  const moderation: ProfileMenuGroup = {
    id: "moderation",
    items: [
      ...(reviewCatalog
        ? [
            {
              href: `${home}/admin/auction-submissions`,
              icon: ShieldCheck,
              label: messages.auctionSubmissions.reviewTitle,
            },
            {
              href: `${home}/admin/item-review`,
              icon: ShieldCheck,
              label: messages.itemReview.title,
            },
            {
              href: `${home}/admin/investigations`,
              icon: ShieldCheck,
              label: messages.investigation.title,
            },
          ]
        : []),
      ...(reviewSellers
        ? [
            {
              href: `${home}/admin/seller-review`,
              icon: ShieldCheck,
              label: messages.sellerReview.title,
            },
          ]
        : []),
    ],
  };

  return (
    <ProfileMenu
      groups={[account, moderation]}
      initials={initialsFromEmail(email)}
      menuLabel={messages.accountDashboard.title}
      signOut={
        <form action={signOut} ref={form}>
          <Input name="locale" type="hidden" unstyled value={locale} />
          <DropdownMenuItem
            data-variant="destructive"
            destructive
            icon={<DecorativeIcon icon={LogOut} />}
            onSelect={(event) => {
              event.preventDefault();
              form.current?.requestSubmit();
            }}
          >
            {messages.common.signOut}
          </DropdownMenuItem>
        </form>
      }
      subtitle={validUsername ? `@${validUsername}` : email}
      title={messages.accountDashboard.title}
    />
  );
}
