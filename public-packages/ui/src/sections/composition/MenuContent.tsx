export type MenuData = {
  currency: string;
  categories: readonly {
    name: string;
    items: readonly { name: string; dietary?: string; price?: number }[];
  }[];
};

export function MenuContent({ menu, language }: { menu: MenuData; language?: string }) {
  const price = new Intl.NumberFormat(language?.split("-")[0] || "en", {
    currency: menu.currency,
    style: "currency",
    trailingZeroDisplay: "stripIfInteger",
  });
  return (
    <div className="grid gap-lg print:text-black">
      {menu.categories.map((category, index) => (
        // biome-ignore lint/suspicious/noArrayIndexKey: Display-only categories may have the same name.
        <section className="grid gap-sm break-inside-avoid" key={`${index}-${category.name}`}>
          <h3 className="text-xl font-semibold">{category.name}</h3>
          <ul className="grid gap-xs">
            {category.items.map((item, itemIndex) => (
              <li
                className="flex flex-wrap justify-between gap-sm border-b border-border py-xs"
                // biome-ignore lint/suspicious/noArrayIndexKey: Display-only items may have the same name.
                key={`${itemIndex}-${item.name}`}
              >
                <span>
                  {item.name}
                  {item.dietary && (
                    <small className="block text-muted-foreground print:text-inherit">
                      {item.dietary}
                    </small>
                  )}
                </span>
                <span>{item.price === undefined ? "Ask for price" : price.format(item.price)}</span>
              </li>
            ))}
          </ul>
        </section>
      ))}
    </div>
  );
}
