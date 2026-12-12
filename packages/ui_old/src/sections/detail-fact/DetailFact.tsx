import { cn } from "cn";

export type DetailFactEntry = {
  id: string;
  label: string;
  value: string;
};

type DetailFactProps = Omit<DetailFactEntry, "id"> & {
  className?: string;
  labelClassName?: string;
  valueClassName?: string;
};

export function DetailFact({
  className,
  label,
  labelClassName,
  value,
  valueClassName,
}: DetailFactProps) {
  return (
    <div className={cn("grid min-w-0 gap-1 wrap-anywhere", className)}>
      <dt className={cn("text-sm leading-[1.5] font-medium text-muted-foreground", labelClassName)}>
        {label}
      </dt>
      <dd className={cn("m-0 text-base leading-[1.5] text-foreground", valueClassName)}>{value}</dd>
    </div>
  );
}
