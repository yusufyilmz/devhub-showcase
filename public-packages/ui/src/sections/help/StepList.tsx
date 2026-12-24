import type { SectionItem } from "../../section/types";
import { Step } from "./Step";

export function StepList({ items }: { items: SectionItem[] }) {
  if (!items.length) return null;
  return (
    <ol className="@container m-0 grid list-none gap-s p-0">
      {items.map((item, index) => (
        <Step
          body={item.content}
          key={item.id}
          number={String(index + 1).padStart(2, "0")}
          title={item.title}
        />
      ))}
    </ol>
  );
}
