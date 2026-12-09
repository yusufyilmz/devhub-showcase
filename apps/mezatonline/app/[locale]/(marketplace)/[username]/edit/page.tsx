import { notFound, redirect } from "next/navigation";

import {
  readPersonalStore,
  readProfile,
  readPublicMemberStore,
} from "@shared/mezatonline-lib/repositories/profiles";
import { lotSlug } from "@shared/mezatonline-lib/services/auction";
import {
  isMemberStoreDesign,
  isMemberUsername,
} from "@shared/mezatonline-lib/services/marketplace";

import { getMessages, isLocale } from "@mezatonline/i18n";

import { readVerifiedSession } from "@/app/auth/session";
import { MemberStoreEditor } from "@/app/views/profile/member-store-editor";
import { MemberStorePage } from "@/app/views/profile/member-store-page";

import { updateMemberStore } from "./actions";

export default async function MemberStoreEditRoute({
  params,
  searchParams,
}: {
  params: Promise<{ locale: string; username: string }>;
  searchParams: Promise<{ notice?: string; preview?: string }>;
}) {
  const { locale, username } = await params;
  const handle = username.toLowerCase();
  if (!isLocale(locale) || !isMemberUsername(handle)) notFound();
  const session = await readVerifiedSession();
  if (!session) notFound();
  const [{ data: profile }, { data: store }] = await Promise.all([
    readProfile(session.client, session.userId),
    readPersonalStore(session.client, session.userId),
  ]);
  if (!profile || profile.username !== handle || !store) notFound();
  if (handle !== username) redirect(`/${locale}/${handle}/edit`);
  const { notice, preview } = await searchParams;
  const messages = getMessages(locale);
  const lot = lotSlug(undefined);
  const published = isMemberStoreDesign(store.published_presentation)
    ? store.published_presentation
    : null;
  const { data: publicStore } = await readPublicMemberStore(session.client, handle);
  const design = store.draft_presentation ?? {
    accent: store.accent,
    appearance: "light" as const,
    avatarUrl: profile.avatar_url,
    bio: profile.bio,
    coverUrl: null,
    gallery: [],
    layout: store.layout,
  };
  const items = publicStore?.items ?? [];
  if (preview === "1") {
    return (
      <MemberStorePage
        isOwner
        isPublic={store.is_public}
        locale={locale}
        lot={lot}
        messages={messages}
        preview
        store={{ ...design, items, username: handle }}
      />
    );
  }
  return (
    <MemberStoreEditor
      action={updateMemberStore}
      design={design}
      isPublic={store.is_public}
      items={items}
      locale={locale}
      messages={messages}
      notice={notice}
      published={published}
      username={handle}
    />
  );
}
