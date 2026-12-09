import { ArrowRight } from "lucide-react";
export function ContentsRow({
  index,
  label,
  targetId,
}: {
  index: string;
  label: string;
  targetId: string;
}) {
  return (
    <li className="min-w-0 border-t border-border/70">
      <a
        className="grid min-w-0 grid-cols-[max-content_minmax(0,1fr)_max-content] items-center gap-md rounded-sm px-s py-md text-lg font-medium wrap-anywhere underline-offset-4 hover:underline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring @min-[40rem]/table-of-contents:text-2xl"
        href={`#${targetId}`}
      >
        <span aria-hidden="true" className="font-mono text-xs tabular-nums text-primary">
          {index}
        </span>
        {label}
        <ArrowRight aria-hidden="true" className="size-4 shrink-0 text-muted-foreground" />
      </a>
    </li>
  );
}
