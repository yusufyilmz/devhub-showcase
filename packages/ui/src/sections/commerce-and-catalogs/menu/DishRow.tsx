export type DishRowProps = {
  title: string;
  note?: string;
  description?: string;
  price?: string;
  availability?: string;
};

export function DishRow({ title, note, description, price, availability }: DishRowProps) {
  return (
    <div className="grid min-w-0 grid-cols-[minmax(0,1fr)_auto] items-baseline gap-sm border-t border-border py-sm">
      <div className="grid min-w-0 gap-1">
        <p className="font-serif font-semibold wrap-anywhere">{title}</p>
        {description && (
          <p className="text-sm text-muted-foreground wrap-anywhere">{description}</p>
        )}
        {note && <p className="text-sm text-muted-foreground wrap-anywhere">{note}</p>}
      </div>
      <div className="grid justify-items-end gap-1 text-end text-sm">
        {price && <span className="tabular-nums">{price}</span>}
        {availability && <span className="text-muted-foreground">{availability}</span>}
      </div>
    </div>
  );
}
