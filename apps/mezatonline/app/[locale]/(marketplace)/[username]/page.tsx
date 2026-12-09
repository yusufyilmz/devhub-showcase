import type { Metadata } from "next";
import { notFound, redirect } from "next/navigation";
import { cache } from "react";

import { supabaseServer } from "@shared/mezatonline-lib/db/server";
import { readMarketplaceEngagement } from "@shared/mezatonline-lib/repositories/marketplace-saves";
import {
  readPersonalStore,
  readProfile,
  readPublicMemberStore,
} from "@shared/mezatonline-lib/repositories/profiles";
import { readSellerReputation } from "@shared/mezatonline-lib/repositories/seller-reputation";
import { lotSlug } from "@shared/mezatonline-lib/services/auction";
import { isMemberUsername } from "@shared/mezatonline-lib/services/marketplace";

import { getMessages, isLocale, type Locale } from "@mezatonline/i18n";

import { readVerifiedSession } from "@/app/auth/session";
import { MemberStorePage } from "@/app/views/profile/member-store-page";

import { updateMemberSave } from "../../actions";

type Params = Promise<{ locale: string; username: string }>;

const loadPublicStore = cache(async (username: string) => {
  const client = await supabaseServer();
  const result = client && (await readPublicMemberStore(client, username));
  if (result?.error) throw new Error("Could not load member storefront");
  return result?.data ?? null;
});

export async function generateMetadata({ params }: { params: Params }): Promise<Metadata> {
  const { locale, username } = await params;
  const handle = username.toLowerCase();
  if (!isLocale(locale) || !isMemberUsername(handle)) return {};
  const store = await loadPublicStore(handle);
  if (!store) return {};
  return {
    alternates: {
      canonical: `/${locale}/${handle}`,
      languages: { en: `/en/${handle}`, tr: `/tr/${handle}` },
    },
    description: store.bio || undefined,
    title: `@${store.username} · Mezatonline`,
  };
}

export default async function MemberStoreRoute({
  params,
  searchParams,
}: {
  params: Params;
  searchParams?: Promise<{ save?: string }>;
}) {
  const { locale, username } = await params;
  const handle = username.toLowerCase();
  if (!isLocale(locale) || !isMemberUsername(handle)) notFound();
  const [published, session] = await Promise.all([loadPublicStore(handle), readVerifiedSession()]);
  const profile = session && (await readProfile(session.client, session.userId)).data;
  const owner = Boolean(profile && profile.username === handle);
  const privateStore =
    !published && owner && session
      ? (await readPersonalStore(session.client, session.userId)).data
      : null;
  const presentation =
    published ??
    (privateStore &&
      profile && {
        accent: privateStore.accent,
        appearance: "light" as const,
        avatarUrl: profile.avatar_url,
        bio: profile.bio,
        coverUrl: null,
        gallery: [],
        items: [],
        layout: privateStore.layout,
        username: handle,
      });
  if (!presentation) notFound();
  if (handle !== username) redirect(`/${locale}/${handle}`);
  const messages = getMessages(locale);
  const readReputation = async () => {
    const client = session?.client ?? (await supabaseServer());
    return client ? (await readSellerReputation(client, { username: handle })).data : null;
  };
  const [engagement, reputation] = await Promise.all([
    published
      ? loadStoreEngagement(locale, handle, (await searchParams)?.save === "failed")
      : undefined,
    readReputation(),
  ]);
  return (
    <MemberStorePage
      engagement={engagement}
      isOwner={owner}
      isPublic={Boolean(published)}
      locale={locale}
      lot={lotSlug(undefined)}
      messages={messages}
      reputation={reputation}
      store={presentation}
    />
  );
}

async function loadStoreEngagement(locale: Locale, username: string, saveFailed: boolean) {
  const client = await supabaseServer();
  if (!client) return undefined;
  const { data, error } = await readMarketplaceEngagement(client, { kind: "seller", username });
  const labels = getMessages(locale).marketplaceSaves;
  const status = saveFailed ? labels.saveFailed : error ? labels.loadFailed : undefined;
  return {
    action: updateMemberSave.bind(null, locale, username, null),
    error: status,
    state: data,
  };
}
