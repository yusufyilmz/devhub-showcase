import { cn } from "cn";
import { ArrowUpRight } from "lucide-react";

import { getSocialWork } from "@shared/types";
import { safeLink } from "@shared/utils";

import { Card } from "../../../cards";
import { ItemContent } from "../../../display/collection-view/ItemContent";
import { ItemMedia } from "../../../display/media/ItemMedia";
import { isSectionImage } from "../../../display/media/iis-section-image";
import { PostMetadata } from "./Post";
import type { PostOptions } from "./types";

export function PostPreview({
  item,
  language,
  variant = "card",
  headingLevel = 3,
}: PostOptions & { variant?: "card" | "featured" | "row"; headingLevel?: 3 | 4 }) {
  const Heading = headingLevel === 4 ? "h4" : "h3";
  const social = getSocialWork(item.url);
  const linked = safeLink(item.url) && !social;
  const hasMedia = isSectionImage(item.imageUrl) || Boolean(social);

  return (
    <Card
      asChild
      className={cn(
        "group/post grid h-full min-w-0 content-start overflow-hidden border-border/70 p-0 text-card-foreground motion-safe:transition-colors focus-within:border-ring",
        linked && "hover:border-ring/65",
        variant === "row" && hasMedia && "@md:grid-cols-[minmax(0,2fr)_minmax(0,3fr)]",
        variant === "featured" && hasMedia && "@2xl:grid-cols-2",
      )}
      interaction="static"
      layout="plain"
      surface="portfolio"
    >
      <article>
        {hasMedia && (
          <div className="min-w-0 self-start bg-muted [&_.work-media]:m-0 [&_.work-media_img]:aspect-[16/10] [&_.work-media_img]:w-full [&_.work-media_img]:rounded-none [&_.work-media_img]:object-cover">
            <ItemMedia item={item} language={language} video={false} />
          </div>
        )}
        <div
          className={cn(
            "grid min-w-0 content-center gap-s p-md wrap-anywhere sm:p-lg",
            variant === "featured" && "bg-linear-to-br from-foreground/5 to-transparent @2xl:p-xl",
          )}
        >
          <PostMetadata item={item} />
          <Heading
            className={cn(
              "m-0 text-balance text-lg leading-tight font-semibold tracking-tight",
              variant === "featured" && "text-2xl @2xl:text-3xl",
            )}
          >
            {linked ? (
              <a
                className="inline-flex items-baseline gap-s rounded-sm underline-offset-4 hover:underline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-ring"
                href={item.url}
              >
                {item.title}
                <ArrowUpRight aria-hidden="true" className="size-4 shrink-0" />
              </a>
            ) : (
              item.title
            )}
          </Heading>
          <div className="grid min-w-0 gap-s text-sm leading-relaxed text-muted-foreground [&_p]:m-0 [&_pre]:overflow-x-auto [&_ul]:list-disc [&_ul]:ps-md">
            <ItemContent hideLink hideMedia hideMetadata item={item} language={language} />
          </div>
        </div>
      </article>
    </Card>
  );
}
