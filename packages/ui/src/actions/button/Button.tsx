import type { ComponentProps } from "react";

import { Button as ButtonPrimitive } from "@base-ui/react/button";
import { Slot } from "@radix-ui/react-slot";
import type { VariantProps } from "class-variance-authority";
import { cn } from "cn";

import { buttonVariants } from "./styles";

function Button({
  className,
  variant = "default",
  size = "default",
  asChild = false,
  type,
  unstyled = false,
  ...props
}: ComponentProps<"button"> &
  VariantProps<typeof buttonVariants> & { asChild?: boolean; unstyled?: boolean }) {
  const Comp = asChild ? Slot : ButtonPrimitive;
  if (unstyled) {
    return (
      <Comp className={className} type={asChild ? undefined : (type ?? "button")} {...props} />
    );
  }

  return (
    <Comp
      className={cn(buttonVariants({ className, size, variant }))}
      data-size={size}
      data-slot="button"
      data-variant={variant}
      type={asChild ? undefined : (type ?? "button")}
      {...props}
    />
  );
}

export { Button, buttonVariants };
