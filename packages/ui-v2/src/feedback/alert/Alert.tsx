import type { ComponentProps, ReactNode } from "react";

import { cva, type VariantProps } from "class-variance-authority";
import { cn } from "cn";
import { CircleAlert, Info } from "lucide-react";

export const alertVariants = cva(
  "relative flex w-full items-start gap-3 rounded-lg border p-4 shadow-xs",
  {
    defaultVariants: { variant: "default" },
    variants: {
      variant: {
        default: "border-border bg-background text-foreground",
        destructive: "border-destructive bg-background text-destructive-text",
      },
    },
  },
);

export type AlertVariants = VariantProps<typeof alertVariants>;

export type AlertProps = Omit<ComponentProps<"div">, "title"> &
  AlertVariants & {
    /** Short heading that names the message. */
    title: ReactNode;
    /** Supporting sentence. Hidden when showDescription is false. */
    description?: ReactNode;
    /** Hides the description while keeping the title. */
    showDescription?: boolean;
  };

/**
 * A static inline message. The icon is decorative: the variant is also named in
 * the title and description, so meaning does not depend on colour alone.
 */
export function Alert({
  className,
  variant = "default",
  title,
  description,
  showDescription = true,
  ...props
}: AlertProps) {
  const isDestructive = variant === "destructive";
  const Icon = isDestructive ? CircleAlert : Info;

  return (
    <div
      className={cn(alertVariants({ variant }), className)}
      data-slot="alert"
      data-variant={variant}
      role={isDestructive ? "alert" : "status"}
      {...props}
    >
      <span
        aria-hidden="true"
        className={cn(
          "grid size-7 shrink-0 place-items-center rounded-md bg-current/10",
          isDestructive ? "text-destructive-text" : "text-primary",
        )}
      >
        <Icon className="size-4" />
      </span>
      <div className="flex min-w-0 flex-col gap-1">
        <p className="text-sm leading-[18px] font-medium">{title}</p>
        {showDescription && description ? (
          <p className="text-muted-foreground text-sm leading-[18px]">{description}</p>
        ) : null}
      </div>
    </div>
  );
}
