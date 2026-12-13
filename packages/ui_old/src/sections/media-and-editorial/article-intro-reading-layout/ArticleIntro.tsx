import { Separator } from "../../../layout/separator";
import { DetailFact, type DetailFactEntry } from "../../detail-fact/DetailFact";

export type ArticleIntroProps = {
  title: string;
  topic?: string;
  summary?: string;
  metadata?: readonly DetailFactEntry[];
  headingId?: string;
  headingLevel?: 1 | 2 | 3;
};

export function ArticleIntro({
  title,
  topic,
  summary,
  metadata = [],
  headingId,
  headingLevel = 2,
}: ArticleIntroProps) {
  const Heading = `h${headingLevel}` as const;

  return (
    <header
      className="@container mx-auto w-full max-w-[57.5rem] min-w-0"
      data-section-type="article-intro"
    >
      <div className="grid min-w-0 gap-6 @min-[40rem]:gap-8">
        <div className="grid min-w-0 gap-3 wrap-anywhere">
          {topic && <p className="m-0 text-sm leading-[1.5] font-medium text-primary">{topic}</p>}
          <Heading
            className="m-0 text-[1.875rem] leading-[1.17] font-semibold tracking-[-0.03em] @min-[40rem]:text-[clamp(2rem,6.3cqi,3.625rem)] @min-[40rem]:leading-[1.07]"
            id={headingId}
          >
            {title}
          </Heading>
          {summary && (
            <p className="m-0 text-base leading-[1.5] text-muted-foreground @min-[40rem]:text-lg">
              {summary}
            </p>
          )}
        </div>
        {metadata.length > 0 && (
          <>
            <Separator />
            <dl className="m-0 grid min-w-0 grid-cols-[repeat(auto-fit,minmax(min(100%,5.75rem),1fr))] gap-x-2 gap-y-4 @min-[40rem]:grid-cols-[repeat(auto-fit,9rem)] @min-[40rem]:gap-x-6">
              {metadata.map(({ id, label, value }) => (
                <DetailFact key={id} label={label} value={value} />
              ))}
            </dl>
          </>
        )}
      </div>
    </header>
  );
}
