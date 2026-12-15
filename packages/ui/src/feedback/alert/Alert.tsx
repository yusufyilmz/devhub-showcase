import type { ComponentProps, ReactNode } from "react";

import { cva, type VariantProps } from "class-variance-authority";
import { CircleAlert, Info } from "lucide-react";

import { cn } from "@shared/theme/cn";

import { Typography } from "../../typography/typography";

export const alertVariants = cva(
  "relative flex w-full items-start gap-sm rounded-xl border px-md py-sm shadow-md",
  {
    defaultVariants: { variant: "default" },
    variants: {
      variant: {
        default: "border-border bg-card text-foreground",
        destructive: "border-destructive bg-card text-destructive-text",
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
          "grid size-7 shrink-0 place-items-center rounded-md",
          isDestructive ? "bg-destructive/14 text-destructive-text" : "bg-primary/14 text-primary",
        )}
      >
        <Icon className="size-4" />
      </span>
      <div className="flex min-w-0 flex-col gap-xs">
        <Typography as="p" className="text-sm leading-4.5 font-medium" variant="inherit">
          {title}
        </Typography>
        {showDescription && description ? (
          <Typography
            as="p"
            className="text-muted-foreground text-sm leading-4.5"
            variant="inherit"
          >
            {description}
          </Typography>
        ) : null}
      </div>
    </div>
  );
}
