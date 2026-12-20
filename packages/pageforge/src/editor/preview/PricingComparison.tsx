import type { ReactNode } from "react";

import type { getMessages } from "@internal/config/i18n";

type Offer = { id: string; title: string; content: ReactNode; details?: string[] };
type Labels = Pick<
  ReturnType<typeof getMessages>["studio"]["sectionLayouts"],
  "plan" | "priceDetails" | "included" | "excluded" | "unspecified"
>;

// Preserve an author's wording and order. The separator is explicit so that
// hyphens, currency ranges and ordinary prose remain untouched.
function featureRows(offers: Offer[]) {
  const rows = new Map<string, Map<string, string[]>>();
  for (const offer of offers) {
    for (const detail of offer.details ?? []) {
      const [name, ...rest] = detail.split(" — ");
      const label = name?.trim() || detail.trim();
      if (!label) continue;
      const row = rows.get(label) ?? new Map<string, string[]>();
      const value = rest.length ? rest.join(" — ").trim() : "✓";
      row.set(offer.id, [...(row.get(offer.id) ?? []), value]);
      rows.set(label, row);
    }
  }
  return rows;
}

function display(value: string, labels: Labels) {
  if (value === "✓")
    return (
      <>
        <span aria-hidden="true">✓</span> {labels.included}
      </>
    );
  if (value === "✕")
    return (
      <>
        <span aria-hidden="true">✕</span> {labels.excluded}
      </>
    );
  if (!value || value === "—")
    return (
      <>
        <span aria-hidden="true">—</span> {labels.unspecified}
      </>
    );
  return value;
}

export function PricingComparison({
  items,
  label,
  labels,
}: {
  items: Offer[];
  label: string;
  labels: Labels;
}) {
  const rows = featureRows(items);
  return (
    <section
      aria-label={label}
      className="min-w-0 max-w-full overflow-x-auto rounded-lg border focus-visible:ring-2 focus-visible:ring-ring [&_a]:inline-flex [&_a]:min-h-11 [&_a]:items-center"
      // biome-ignore lint/a11y/noNoninteractiveTabindex: keyboard users need to scroll the table even when offers have no links.
      tabIndex={0}
    >
      <table
        className="w-full table-fixed text-left text-sm wrap-anywhere [&_td]:p-sm [&_th]:p-sm [&_tr]:border-b"
        style={{ minWidth: `${8 + 12 * items.length}rem` }}
      >
        <caption className="sr-only">{label}</caption>
        <thead>
          <tr>
            <th className="w-32" scope="col">
              {labels.plan}
            </th>
            {items.map((item) => (
              <th key={item.id} scope="col">
                {item.title}
              </th>
            ))}
          </tr>
        </thead>
        <tbody>
          <tr className="align-top">
            <th scope="row">{labels.priceDetails}</th>
            {items.map((item) => (
              <td key={item.id}>{item.content}</td>
            ))}
          </tr>
          {Array.from(rows, ([name, values]) => (
            <tr key={name}>
              <th scope="row">{name}</th>
              {items.map(({ id }) => (
                <td key={id}>{display(values.get(id)?.join(", ") ?? "", labels)}</td>
              ))}
            </tr>
          ))}
        </tbody>
      </table>
    </section>
  );
}
