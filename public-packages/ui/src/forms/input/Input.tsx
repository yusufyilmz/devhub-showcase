import { type ComponentProps, type ReactElement, type ReactNode, useId } from "react";

import { cn } from "../../styles/cn";

type InputPresentationProps = {
  /** `comfortable` is the 44px field; `compact` is the 36px default. */
  density?: "compact" | "comfortable";
  helperText?: ReactNode;
  /** Decorative icon. Its position follows the current text direction. */
  icon?: ReactNode;
  iconPosition?: "start" | "end";
  /** `lg` is the 59px field used on public portfolio pages. */
  size?: "md" | "lg";
  unstyled?: boolean;
};

export type InputFieldProps = Omit<ComponentProps<"input">, "size"> &
  InputPresentationProps & {
    /** Native size attribute (visible character width). */
    htmlSize?: number;
    textarea?: false;
  };

export type InputTextareaProps = ComponentProps<"textarea"> &
  InputPresentationProps & {
    /** Renders a native multiline text field. Pass `rows` to set its visible height. */
    textarea: true;
    htmlSize?: never;
    type?: never;
  };

export type InputProps = InputFieldProps | InputTextareaProps;

type TextareaSizing = "content" | "fixed";

const heights = {
  comfortable: { field: "h-11", multiline: "min-h-11" },
  compact: { field: "h-9", multiline: "min-h-9" },
  lg: { field: "h-[59px]", multiline: "min-h-[59px]" },
};

function inputClassName({
  className,
  density,
  invalidField,
  iconPosition,
  large,
  textareaSizing,
}: Pick<InputPresentationProps, "density" | "iconPosition"> & {
  className?: string;
  invalidField: boolean;
  large: boolean;
  textareaSizing?: TextareaSizing;
}) {
  const scale = large ? "lg" : (density ?? "compact");
  const controlSize = textareaSizing ? "multiline" : "field";
  return cn(
    "block w-full min-w-0 rounded-2xl border border-input bg-card px-sm text-sm leading-5 text-foreground shadow-md outline-none placeholder:text-muted-foreground enabled:hover:border-primary focus-visible:border-ring focus-visible:ring-2 focus-visible:ring-ring disabled:cursor-not-allowed disabled:opacity-60 motion-safe:transition-[border-color,box-shadow] motion-duration-fast",
    textareaSizing && "resize-none py-2",
    textareaSizing === "content" && "field-sizing-content max-h-40",
    heights[scale][controlSize],
    large && "px-(--spacing-md) text-base leading-[25px]",
    iconPosition === "start" &&
      (large ? "ps-[calc(var(--spacing-md)+1.5rem)]" : "ps-[calc(var(--spacing-sm)+1.5rem)]"),
    iconPosition === "end" &&
      (large ? "pe-[calc(var(--spacing-md)+1.5rem)]" : "pe-[calc(var(--spacing-sm)+1.5rem)]"),
    invalidField &&
      "border-destructive enabled:hover:border-destructive focus-visible:border-destructive focus-visible:ring-destructive/20",
    className,
  );
}

function InputWithIcon({
  children,
  disabled,
  icon,
  position,
  large,
}: {
  children: ReactElement;
  disabled?: boolean;
  icon: ReactNode;
  position: "start" | "end";
  large: boolean;
}) {
  const offset = large ? "md" : "sm";
  const placement = {
    end: { md: "end-(--spacing-md)", sm: "end-(--spacing-sm)" },
    start: { md: "start-(--spacing-md)", sm: "start-(--spacing-sm)" },
  };
  return (
    <div className="relative w-full min-w-0" data-slot="input-with-icon">
      {children}
      <span
        aria-hidden="true"
        className={cn(
          "pointer-events-none absolute inset-y-0 flex items-center text-foreground [&>svg]:size-4 [&>svg]:shrink-0",
          placement[position][offset],
          disabled && "opacity-60",
        )}
      >
        {icon}
      </span>
    </div>
  );
}

function splitInputProps<T extends InputProps>({
  "aria-describedby": describedBy,
  "aria-invalid": invalid,
  className,
  density,
  helperText,
  icon,
  iconPosition,
  size,
  textarea: _textarea,
  unstyled,
  ...nativeProps
}: T) {
  return {
    nativeProps,
    presentation: {
      className,
      density,
      describedBy,
      helperText,
      icon,
      iconPosition,
      invalid,
      size,
      unstyled,
    },
  };
}

type ControlProps = Pick<
  ComponentProps<"input">,
  "aria-describedby" | "aria-invalid" | "className"
> & {
  "data-density"?: InputPresentationProps["density"];
  "data-size"?: InputPresentationProps["size"];
  "data-slot"?: "input";
};

/** Collect a single line of text in a native field. */
export function Input(props: InputProps) {
  if (props.textarea === true) {
    const {
      nativeProps: { type: _type, htmlSize: _htmlSize, rows, ...nativeProps },
      presentation,
    } = splitInputProps(props);
    return (
      <InputFrame
        {...presentation}
        disabled={props.disabled}
        textareaSizing={rows === undefined ? "content" : "fixed"}
      >
        {(controlProps) => <textarea rows={rows ?? 1} {...nativeProps} {...controlProps} />}
      </InputFrame>
    );
  }

  const {
    nativeProps: { htmlSize, ...nativeProps },
    presentation,
  } = splitInputProps(props);
  return (
    <InputFrame {...presentation} disabled={props.disabled}>
      {(controlProps) => <input size={htmlSize} {...nativeProps} {...controlProps} />}
    </InputFrame>
  );
}

function InputFrame({
  children,
  className,
  density = "compact",
  describedBy,
  disabled,
  helperText,
  icon,
  iconPosition = "start",
  invalid,
  size = "md",
  textareaSizing,
  unstyled = false,
}: InputPresentationProps & {
  children: (props: ControlProps) => ReactElement;
  className?: string;
  describedBy?: string;
  disabled?: boolean;
  invalid?: ComponentProps<"input">["aria-invalid"];
  textareaSizing?: TextareaSizing;
}) {
  const helperId = useId();
  const large = size === "lg";
  const invalidField = invalid !== undefined && String(invalid) !== "false";
  const hasHelper = Boolean(helperText) || helperText === 0;
  const describedByIds = [describedBy, hasHelper ? helperId : undefined].filter(Boolean).join(" ");
  const fieldClassName = unstyled
    ? className
    : inputClassName({
        className,
        density,
        iconPosition: icon ? iconPosition : undefined,
        invalidField,
        large,
        textareaSizing,
      });

  const control = children({
    "aria-describedby": describedByIds || undefined,
    "aria-invalid": invalid,
    className: fieldClassName,
    "data-density": unstyled ? undefined : density,
    "data-size": unstyled ? undefined : size,
    "data-slot": unstyled ? undefined : "input",
  });

  const field =
    !unstyled && icon ? (
      <InputWithIcon disabled={disabled} icon={icon} large={large} position={iconPosition}>
        {control}
      </InputWithIcon>
    ) : (
      control
    );

  if (!hasHelper) return field;

  return (
    <div className="grid min-w-0 gap-(--spacing-xs)">
      {field}
      <p
        className={cn(
          "px-1 text-xs leading-4",
          invalidField ? "text-destructive-text" : "text-muted-foreground",
        )}
        data-slot="input-helper"
        id={helperId}
      >
        {helperText}
      </p>
    </div>
  );
}
