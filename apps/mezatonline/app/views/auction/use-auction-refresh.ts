"use client";

import { useRouter } from "next/navigation";
import { useEffect } from "react";

import { type SupabaseBrowserConfig, supabaseBrowser } from "@shared/mezatonline-lib/db/browser";

export function useAuctionRefresh(
  slug: string,
  config: SupabaseBrowserConfig | null | undefined,
  closed: boolean,
) {
  const router = useRouter();
  const { url, key } = config ?? {};

  useEffect(() => {
    if (closed) return;
    const refresh = () => router.refresh();
    const poll = window.setInterval(refresh, 5000);
    window.addEventListener("online", refresh);

    const client = url && key ? supabaseBrowser({ key, url }) : null;
    let channel: ReturnType<NonNullable<typeof client>["channel"]> | undefined;
    const subscribe = client
      ? window.setTimeout(() => {
          channel = client
            .channel(`auction:${slug}`, { config: { private: true } })
            .on("broadcast", { event: "auction_changed" }, refresh)
            .subscribe((status) => {
              if (status === "SUBSCRIBED") refresh();
            });
        }, 0)
      : undefined;

    return () => {
      window.clearInterval(poll);
      window.clearTimeout(subscribe);
      window.removeEventListener("online", refresh);
      if (client && channel) client.removeChannel(channel).catch(() => {});
    };
  }, [closed, key, router, slug, url]);
}
