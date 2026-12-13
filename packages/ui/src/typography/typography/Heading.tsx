import { Typography } from "./Typography";
import type { TypographyProps } from "./types";

// Convenience components for common typography patterns
export function Heading1({ className, ...props }: Omit<TypographyProps, "variant">) {
  return <Typography className={className} variant="h1" {...props} />;
}

export function Heading2({ className, ...props }: Omit<TypographyProps, "variant">) {
  return <Typography className={className} variant="h2" {...props} />;
}

export function Heading3({ className, ...props }: Omit<TypographyProps, "variant">) {
  return <Typography className={className} variant="h3" {...props} />;
}

export function Heading4({ className, ...props }: Omit<TypographyProps, "variant">) {
  return <Typography className={className} variant="h4" {...props} />;
}

export function Heading5({ className, ...props }: Omit<TypographyProps, "variant">) {
  return <Typography className={className} variant="h5" {...props} />;
}

export function Heading6({ className, ...props }: Omit<TypographyProps, "variant">) {
  return <Typography className={className} variant="h6" {...props} />;
}

export function Body1({ className, ...props }: Omit<TypographyProps, "variant">) {
  return <Typography className={className} variant="body1" {...props} />;
}

export function Body2({ className, ...props }: Omit<TypographyProps, "variant">) {
  return <Typography className={className} variant="body2" {...props} />;
}

export function Caption({ className, ...props }: Omit<TypographyProps, "variant">) {
  return <Typography className={className} variant="caption" {...props} />;
}

export function Lead({ className, ...props }: Omit<TypographyProps, "variant">) {
  return <Typography className={className} variant="lead" {...props} />;
}

export function Muted({ className, ...props }: Omit<TypographyProps, "variant">) {
  return <Typography className={className} color="muted" variant="body2" {...props} />;
}

export type { TypographyProps } from "./types";
