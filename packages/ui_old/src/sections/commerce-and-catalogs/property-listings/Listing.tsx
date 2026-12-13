import { Card } from "../../../cards";
import { Badge } from "../../../core/badge";
import { isSectionImage } from "../../../display/media/section-image";

export type ListingProps = {
  title: string;
  value: string;
  body?: string;
  kind?: string;
  factLabel?: string;
  image?: { src: string; alt: string };
  layout?: "wide" | "narrow";
};

export function Listing({
  title,
  value,
  body,
  kind,
  factLabel,
  image,
  layout = "wide",
}: ListingProps) {
  return (
    <article className="@container min-w-0" data-layout={layout}>
      <Card
        className="group/listing grid min-w-0 gap-md overflow-hidden rounded-2xl p-sm shadow-md data-[layout=wide]:@min-[54rem]:grid-cols-[minmax(0,760fr)_minmax(0,408fr)] data-[layout=wide]:@min-[54rem]:items-center data-[layout=wide]:@min-[54rem]:gap-2xl data-[layout=wide]:@min-[54rem]:p-md"
        data-layout={layout}
        interaction="static"
        layout="plain"
      >
        {image && isSectionImage(image.src) && (
          // biome-ignore lint/performance/noImgElement: Listing artwork is supplied by the owner.
          <img
            alt={image.alt}
            className="aspect-[315/236] w-full rounded-2xl object-cover group-data-[layout=wide]/listing:@min-[54rem]:aspect-[760/500]"
            src={image.src}
          />
        )}
        <div className="grid min-w-0 gap-md p-s group-data-[layout=wide]/listing:@min-[54rem]:py-md">
          {kind && (
            <Badge className="w-fit rounded-full px-sm py-s font-mono text-[0.6875rem] tracking-wider">
              {kind}
            </Badge>
          )}
          <h3 className="text-2xl font-semibold leading-tight tracking-tight wrap-anywhere group-data-[layout=wide]/listing:@min-[54rem]:text-4xl">
            {title}
          </h3>
          <div className="grid gap-xs border-t border-border py-md">
            {factLabel && (
              <p className="font-mono text-[0.6875rem] tracking-wider text-muted-foreground">
                {factLabel}
              </p>
            )}
            <p className="text-[2.5rem] font-semibold leading-[1.12] tracking-tight group-data-[layout=wide]/listing:@min-[54rem]:text-[3.5rem]">
              {value}
            </p>
          </div>
          {body && <p className="text-muted-foreground">{body}</p>}
        </div>
      </Card>
    </article>
  );
}
