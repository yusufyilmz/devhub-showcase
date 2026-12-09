import type { PublicMemberStore } from "@shared/mezatonline-lib/repositories/profiles";
import type { SellerReputation as Reputation } from "@shared/mezatonline-lib/repositories/seller-reputation";
import { Settings } from "lucide-react";

import type { Locale, Messages } from "@mezatonline/i18n";

import { HeaderLink } from "../../layout/header/header-link";
import { ShellLayout } from "../../layout/page/shell-layout";
import type { MemberEngagementProps } from "../marketplace/member-engagement";
import { StorefrontView } from "./storefront-view";

function storefrontStatus({
  isOwner,
  isPublic,
  labels,
  messages,
  preview,
}: {
  isOwner: boolean;
  isPublic: boolean;
  labels: Messages["memberStore"];
  messages: Messages;
  preview: boolean;
}) {
  if (preview) return messages.storeEditor.privatePreview;
  if (!isOwner) return labels.publicStorefront;
  return isPublic ? labels.ownerPublic : labels.privateStore;
}

export function MemberStorePage({
  engagement,
  isOwner,
  isPublic,
  locale,
  lot,
  messages,
  reputation,
  preview = false,
  store,
}: {
  engagement?: MemberEngagementProps;
  isOwner: boolean;
  isPublic: boolean;
  locale: Locale;
  lot: string;
  messages: Messages;
  reputation?: Reputation | null;
  preview?: boolean;
  store: PublicMemberStore;
}) {
  const labels = messages.memberStore;
  const status = storefrontStatus({ isOwner, isPublic, labels, messages, preview });
  return (
    <ShellLayout
      headerActions={
        isOwner && (
          <HeaderLink href={`/${locale}/${store.username}/edit`} icon={Settings}>
            {labels.editStore}
          </HeaderLink>
        )
      }
      title={`@${store.username}`}
    >
      {preview && (
        <p className="mb-4 text-muted-foreground" role="status">
          {messages.storeEditor.privatePreview}
        </p>
      )}
      <StorefrontView
        engagement={engagement}
        locale={locale}
        lot={lot}
        messages={messages}
        preview={preview}
        reputation={reputation}
        status={preview ? undefined : status}
        store={store}
      />
    </ShellLayout>
  );
}
