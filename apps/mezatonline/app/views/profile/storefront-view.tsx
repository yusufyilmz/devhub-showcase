import Image from "next/image";

import type { PublicMemberStore } from "@shared/mezatonline-lib/repositories/profiles";
import type { SellerReputation as Reputation } from "@shared/mezatonline-lib/repositories/seller-reputation";
import { Gavel, Package } from "lucide-react";

import type { Locale, Messages } from "@mezatonline/i18n";

import { Avatar, AvatarFallback, AvatarImage } from "../../components/avatar";
import { Card, CardContent, CardHeader, CardTitle } from "../../components/card";
import { DecorativeIcon } from "../../components/decorative-icon";
import { HeaderLink } from "../../layout/header/header-link";
import type { MemberEngagementProps } from "../marketplace/member-engagement";
import { MemberEngagement } from "../marketplace/member-engagement";
import { SellerReputation } from "./seller-reputation";

const storefrontPalettes = { amber: "copper", indigo: "indigo", teal: "emerald" };

export function StorefrontView({
  engagement,
  locale,
  lot,
  messages,
  preview = false,
  reputation,
  status,
  store,
}: {
  engagement?: MemberEngagementProps;
  locale: Locale;
  lot: string;
  messages: Messages;
  preview?: boolean;
  reputation?: Reputation | null;
  status?: string;
  store: PublicMemberStore;
}) {
  const labels = messages.memberStore;
  return (
    <div
      className={`grid gap-6 rounded-2xl bg-background p-4 text-foreground sm:p-6 ${store.appearance === "dark" ? "[color-scheme:dark]" : "[color-scheme:light]"}`}
      data-brand={storefrontPalettes[store.accent]}
      data-store-appearance={store.appearance}
      data-store-preview={preview ? "" : undefined}
    >
      <section aria-label={`@${store.username}`} className="grid gap-4">
        <div className="relative">
          {store.coverUrl ? (
            <Image
              alt=""
              className="aspect-[2/1] w-full rounded-2xl object-cover sm:aspect-[4/1]"
              height={320}
              referrerPolicy="no-referrer"
              src={store.coverUrl}
              unoptimized
              width={1280}
            />
          ) : (
            <div className="aspect-[2/1] w-full rounded-2xl bg-muted sm:aspect-[4/1]" />
          )}
          <div className="relative z-10 -mt-10 flex flex-col gap-4 px-1 sm:-mt-12 sm:flex-row sm:items-end sm:px-4">
            <Avatar className="size-20 border-4 border-background sm:size-24">
              {store.avatarUrl && <AvatarImage alt="" src={store.avatarUrl} />}
              <AvatarFallback>{store.username.slice(0, 2).toUpperCase()}</AvatarFallback>
            </Avatar>
            <div className="min-w-0 space-y-2 pb-1">
              {status ? (
                <p className="text-sm font-medium" role={preview ? undefined : "status"}>
                  {status}
                </p>
              ) : null}
              {store.bio && <p className="break-words whitespace-pre-line">{store.bio}</p>}
              {engagement && (
                <MemberEngagement
                  {...engagement}
                  kind="seller"
                  labels={messages.marketplaceSaves}
                  locale={locale}
                  lot={lot}
                />
              )}
            </div>
          </div>
        </div>
      </section>
      {reputation && (
        <SellerReputation
          labels={messages.sellerReputation}
          locale={locale}
          reputation={reputation}
          showReviews
        />
      )}
      {store.gallery.length > 0 && (
        <section aria-labelledby="member-gallery" className="grid gap-4">
          <h2 className="font-display text-2xl font-semibold" id="member-gallery">
            {messages.storeEditor.galleryTitle}
          </h2>
          <div className="grid grid-cols-2 gap-3 sm:grid-cols-4">
            {store.gallery.map((url) => (
              <Image
                alt=""
                className="aspect-square w-full rounded-lg object-cover"
                height={240}
                key={url}
                referrerPolicy="no-referrer"
                src={url}
                unoptimized
                width={240}
              />
            ))}
          </div>
        </section>
      )}
      <section aria-labelledby="member-inventory" className="grid gap-4">
        <h2
          className="flex items-center gap-2 font-display text-2xl font-semibold"
          id="member-inventory"
        >
          <DecorativeIcon icon={Package} size={20} />
          {labels.inventory}
        </h2>
        {store.items.length ? (
          <ul
            className={
              store.layout === "grid" ? "grid gap-4 sm:grid-cols-2 lg:grid-cols-3" : "grid gap-4"
            }
          >
            {store.items.map((item) => (
              <li key={item.id}>
                <Card className="h-full border-current/15 bg-transparent text-inherit ring-0">
                  <CardHeader>
                    <CardTitle className="break-words">
                      <HeaderLink
                        className="min-h-8 px-0 text-inherit"
                        href={`/${locale}/${store.username}/items/${item.id}`}
                      >
                        {item.title}
                      </HeaderLink>
                    </CardTitle>
                  </CardHeader>
                  <CardContent className="grid gap-3">
                    {item.description && (
                      <p className="break-words whitespace-pre-line">{item.description}</p>
                    )}
                    {item.auctionSlug && (
                      <HeaderLink
                        className="justify-self-start"
                        href={`/${locale}/auctions/${item.auctionSlug}`}
                        icon={Gavel}
                      >
                        {labels.openAuction}
                      </HeaderLink>
                    )}
                  </CardContent>
                </Card>
              </li>
            ))}
          </ul>
        ) : (
          <p>{labels.empty}</p>
        )}
      </section>
    </div>
  );
}
