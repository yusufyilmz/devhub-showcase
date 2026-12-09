import { Badge } from "../../../core/badge";
import { ItemContent } from "../../../display/collection-view/ItemContent";
import { ItemMedia } from "../../../display/media/ItemMedia";
import type { PostOptions } from "./types";

export function Post({ item, language, showTitle = true }: PostOptions & { showTitle?: boolean }) {
  return (
    <article className="mx-auto grid min-w-0 max-w-5xl gap-lg py-lg wrap-anywhere sm:gap-xl">
      {(showTitle || item.value || item.period) && (
        <header className="mx-auto grid w-full max-w-[68ch] gap-md border-b border-border/70 pb-lg">
          <PostMetadata item={item} />
          {showTitle && (
            <h2 className="m-0 text-balance text-3xl leading-tight font-semibold tracking-tight sm:text-5xl">
              {item.title}
            </h2>
          )}
        </header>
      )}
      <ItemMedia item={item} language={language} video={false} />
      <div className="mx-auto grid w-full min-w-0 max-w-[68ch] gap-md text-base leading-[1.8] text-foreground [&_a]:w-fit [&_a]:underline [&_a]:underline-offset-4 [&_pre]:overflow-x-auto [&_ul]:list-disc [&_ul]:ps-md">
        <PostBody item={item} language={language} />
      </div>
    </article>
  );
}

export function PostBody({ item, language }: PostOptions) {
  return <ItemContent hideMedia hideMetadata item={item} language={language} />;
}

export function PostMetadata({ item }: Pick<PostOptions, "item">) {
  if (!item.value && !item.period) return null;

  return (
    <div className="flex min-w-0 flex-wrap items-center gap-s text-sm text-muted-foreground">
      {item.value && <Badge className="max-w-full whitespace-normal">{item.value}</Badge>}
      {item.period && <span>{item.period}</span>}
    </div>
  );
}
