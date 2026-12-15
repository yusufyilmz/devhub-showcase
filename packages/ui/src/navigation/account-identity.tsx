import type { ComponentProps, ReactNode } from "react";

import { cn } from "../../../theme/src/utils/cn";
import { Avatar } from "../feedback/avatar";

type AccountIdentityProps = {
  avatar: ComponentProps<typeof Avatar>;
  name: ReactNode;
  subtitle?: ReactNode;
  trailing?: ReactNode;
  compact?: boolean;
  className?: string;
  nameClassName?: string;
};

export function AccountIdentity({
  avatar,
  name,
  subtitle,
  trailing,
  compact = false,
  className,
  nameClassName,
}: AccountIdentityProps) {
  return (
    <>
      <Avatar alt="" {...avatar} />
      {compact ? (
        <span className="sr-only">{name}</span>
      ) : (
        <>
          <span className={cn("flex min-w-0 flex-col font-sans leading-4", className)}>
            <span className={cn("truncate text-sm font-medium text-foreground", nameClassName)}>
              {name}
            </span>
            {subtitle ? (
              <span className="truncate text-xs leading-normal text-muted-foreground">
                {subtitle}
              </span>
            ) : null}
          </span>
          {trailing}
        </>
      )}
    </>
  );
}
