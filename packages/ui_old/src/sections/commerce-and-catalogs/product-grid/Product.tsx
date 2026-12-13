import { isSectionImage } from "../../../display/media/section-image";

export type ProductProps = {
  title: string;
  price: string;
  image?: { src: string; alt: string };
};

export function Product({ title, price, image }: ProductProps) {
  return (
    <article className="@container grid min-w-0 max-w-[27.5rem] gap-md">
      {image && isSectionImage(image.src) && (
        <div className="grid place-items-center rounded-2xl bg-muted px-[14.5%] py-[10.9%]">
          {/* biome-ignore lint/performance/noImgElement: Catalog artwork is provided by the caller. */}
          <img
            alt={image.alt}
            className="aspect-[3/2] w-full object-cover shadow-md"
            src={image.src}
          />
        </div>
      )}
      <div className="flex flex-wrap items-baseline justify-between gap-sm font-semibold">
        <h3 className="min-w-0 text-xl text-foreground wrap-anywhere">{title}</h3>
        <p className="whitespace-nowrap text-[1.625rem] leading-tight text-primary">{price}</p>
      </div>
    </article>
  );
}
