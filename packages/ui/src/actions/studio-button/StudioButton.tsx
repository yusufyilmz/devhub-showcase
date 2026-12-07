import type { ComponentProps, ReactNode } from "react";

import { Button as ButtonPrimitive } from "@base-ui/react/button";
import { Slot } from "@radix-ui/react-slot";
import { ArrowLeft, ArrowUpRight, Download, House, LoaderCircle, Plus } from "lucide-react";

import { isStandalone, studioButtonClasses } from "./styles";
import type { StudioButtonKind, StudioButtonProps } from "./types";

const kinds: Record<
  StudioButtonKind,
  { startIcon?: ReactNode; endIcon?: ReactNode; label?: ReactNode }
> = {
  // Labels are not set here: callers pass localized children, so server and client trees share this file.
  add: { startIcon: <Plus /> },
  back: { startIcon: <ArrowLeft className="rtl:rotate-180" /> },
  download: { label: "Download CV", startIcon: <Download /> },
  home: { startIcon: <House /> },
  project: { endIcon: <ArrowUpRight /> },
};

function Icon({ icon, position }: { icon: ReactNode; position: "inline-start" | "inline-end" }) {
  if (!icon) return null;
  return (
    <span aria-hidden="true" data-icon={position}>
      {icon}
    </span>
  );
}

type StudioButtonPreset = (typeof kinds)[StudioButtonKind];

function StudioButtonContent({
  children,
  endIcon,
  loading,
  loadingLabel,
  preset,
  startIcon,
}: Pick<StudioButtonProps, "children" | "endIcon" | "loading" | "loadingLabel" | "startIcon"> & {
  preset?: StudioButtonPreset;
}) {
  const leadingIcon = loading ? (
    <LoaderCircle className="motion-safe:animate-spin" size={16} />
  ) : (
    (startIcon ?? preset?.startIcon)
  );
  return (
    <>
      <Icon icon={leadingIcon} position="inline-start" />
      {loading ? (loadingLabel ?? children) : (children ?? preset?.label)}
      <Icon icon={endIcon ?? preset?.endIcon} position="inline-end" />
    </>
  );
}

function dataAttributes(variant: NonNullable<StudioButtonProps["variant"]>) {
  return {
    "data-slot": "button",
    "data-studio-button": variant === "primary" || variant === "subtle" ? variant : undefined,
    "data-variant": variant,
  };
}

function resolveType(
  slotted: boolean,
  type: StudioButtonProps["type"],
  variant: NonNullable<StudioButtonProps["variant"]>,
) {
  if (slotted) return undefined;
  return type ?? (isStandalone(variant) ? "submit" : "button");
}

export function StudioButton({
  variant = "primary",
  size = "default",
  kind,
  asChild = false,
  colorScheme,
  fullWidth,
  loading,
  loadingLabel,
  disabled,
  startIcon,
  endIcon,
  href,
  target,
  rel,
  download,
  className,
  children,
  ...props
}: StudioButtonProps) {
  const slotted = asChild && !loading;
  const unavailable = loading || disabled;
  const busy = loading || props["aria-busy"];
  const classes = studioButtonClasses({ className, colorScheme, fullWidth, size, variant });
  const data = dataAttributes(variant);
  const content = (
    <StudioButtonContent
      endIcon={endIcon}
      loading={loading}
      loadingLabel={loadingLabel}
      preset={kind ? kinds[kind] : undefined}
      startIcon={startIcon}
    >
      {children}
    </StudioButtonContent>
  );

  if (href && !slotted) {
    const anchor = props as ComponentProps<"a">;
    return (
      <a
        className={classes}
        download={download}
        href={unavailable ? undefined : href}
        rel={rel}
        target={target}
        {...anchor}
        {...data}
        aria-busy={busy}
        aria-disabled={unavailable || undefined}
        onClick={unavailable ? undefined : anchor.onClick}
        tabIndex={unavailable ? -1 : props.tabIndex}
      >
        {content}
      </a>
    );
  }

  const Comp = slotted ? Slot : ButtonPrimitive;

  return (
    <Comp
      className={classes}
      {...data}
      {...props}
      aria-busy={busy}
      disabled={unavailable}
      type={resolveType(slotted, props.type, variant)}
    >
      {slotted ? children : content}
    </Comp>
  );
}
