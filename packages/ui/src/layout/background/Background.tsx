import "./background.css";
import "./image-backgrounds.css";

import { cn } from "cn";

import { BackgroundLayers } from "./BackgroundLayers";
import { backgroundVariants } from "./styles";
import type { BackgroundProps } from "./types";

export function Background({
  className,
  effect,
  image,
  variant,
  pattern,
  gradient,
  dots,
  grid,
  lines,
  mask,
  overlay,
  animation,
  blur,
  radius,
  shadow,
  children,
  ...props
}: BackgroundProps) {
  return (
    <div
      className={cn(
        backgroundVariants({
          animation,
          blur,
          gradient: typeof gradient === "string" ? gradient : undefined,
          overlay,
          pattern,
          radius,
          shadow,
          variant,
        }),
        className,
      )}
      data-effect={effect}
      data-image={image}
      data-slot="background"
      {...props}
    >
      <BackgroundLayers
        dots={dots}
        gradient={typeof gradient === "object" ? (gradient ?? undefined) : undefined}
        grid={grid}
        lines={lines}
        mask={mask}
      />
      {children}
    </div>
  );
}

// Convenience components for common background patterns
export function PrimaryBackground({
  className,
  children,
  ...props
}: Omit<BackgroundProps, "variant">) {
  return (
    <Background className={className} variant="default" {...props}>
      {children}
    </Background>
  );
}

export function CardBackground({
  className,
  children,
  ...props
}: Omit<BackgroundProps, "variant">) {
  return (
    <Background className={className} variant="card" {...props}>
      {children}
    </Background>
  );
}

export function GradientBackground({
  className,
  children,
  ...props
}: Omit<BackgroundProps, "gradient">) {
  return (
    <Background className={className} gradient="primary" {...props}>
      {children}
    </Background>
  );
}

export function PatternBackground({
  className,
  children,
  ...props
}: Omit<BackgroundProps, "pattern">) {
  return (
    <Background className={className} pattern="dots" {...props}>
      {children}
    </Background>
  );
}

/** Theme-coloured aurora wash and dot grid (live home hero). Transparent unless a variant is given. */
export function GlowBackground({
  className,
  children,
  variant = "transparent",
  ...props
}: Omit<BackgroundProps, "effect">) {
  return (
    <Background className={className} effect="aurora" variant={variant} {...props}>
      {children}
    </Background>
  );
}

export function AnimatedBackground({
  className,
  children,
  ...props
}: Omit<BackgroundProps, "animation">) {
  return (
    <Background animation="pulse" className={className} {...props}>
      {children}
    </Background>
  );
}

export type { BackgroundProps } from "./types";
