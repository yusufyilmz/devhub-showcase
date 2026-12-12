import { cn } from "cn";

import { ButtonElement } from "./ButtonElement";
import { ExpressiveButton } from "./ExpressiveButton";
import { expressiveButtonVariants } from "./expressive-styles";
import { buttonVariants, iconButtonVariants } from "./styles";
import type { ButtonProps } from "./types";

export type { ButtonProps } from "./types";

export function Button(props: ButtonProps) {
  if (props.href !== undefined) {
    const {
      presentation,
      className,
      size,
      variant = "primary",
      startIcon,
      endIcon,
      children,
      ...linkProps
    } = props;
    return (
      <a
        className={
          variant === "unstyled"
            ? className
            : cn(expressiveButtonVariants({ size, variant }), "motion-press", className)
        }
        data-presentation={presentation}
        data-slot="button"
        data-variant={variant}
        {...linkProps}
      >
        {startIcon}
        {children}
        {endIcon}
      </a>
    );
  }

  if (props.presentation === "expressive") {
    const { href: _href, presentation: _presentation, ...expressiveProps } = props;
    return <ExpressiveButton {...expressiveProps} />;
  }

  const {
    className,
    variant = "default",
    size = "default",
    loading = false,
    loadingLabel,
    unstyled = false,
    disabled,
    children,
    startIcon,
    endIcon,
    presentation,
    ...buttonProps
  } = props;
  const classes =
    presentation === "icon"
      ? iconButtonVariants({ size: props.size, variant: props.variant })
      : buttonVariants({ size: props.size, variant: props.variant });

  return (
    <ButtonElement
      className={
        unstyled
          ? className
          : cn(classes, !disabled && !loading && "motion-press", loading && "relative", className)
      }
      data-size={unstyled ? undefined : size}
      data-slot={unstyled ? undefined : "button"}
      data-variant={unstyled ? undefined : variant}
      disabled={disabled}
      loading={loading}
      loadingLabel={loadingLabel}
      showLoadingIndicator={!unstyled}
      {...buttonProps}
    >
      {startIcon}
      {children}
      {endIcon}
    </ButtonElement>
  );
}
