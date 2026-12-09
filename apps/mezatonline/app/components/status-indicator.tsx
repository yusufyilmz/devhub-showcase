import { cva, type VariantProps } from "class-variance-authority";
import { cn } from "cn";

const statusIndicatorVariants = cva("inline-block shrink-0 rounded-full", {
  defaultVariants: {
    size: "md",
    tone: "success",
  },
  variants: {
    size: {
      lg: "size-3",
      md: "size-2.5",
      sm: "size-2",
    },
    tone: {
      destructive: "bg-destructive",
      muted: "bg-muted-foreground",
      success: "bg-success",
      warning: "bg-warning",
    },
  },
});

export function StatusIndicator({
  className,
  size,
  tone,
}: {
  className?: string;
  size?: VariantProps<typeof statusIndicatorVariants>["size"];
  tone?: VariantProps<typeof statusIndicatorVariants>["tone"];
}) {
  return (
    <span aria-hidden="true" className={cn(statusIndicatorVariants({ size, tone }), className)} />
  );
}

export type AuctionStatusTone = "success" | "warning" | "muted";

export function auctionStatusTone(state: string): AuctionStatusTone {
  if (state === "closing" || state === "scheduled") return "warning";
  if (state === "unsold") return "muted";
  return "success";
}
