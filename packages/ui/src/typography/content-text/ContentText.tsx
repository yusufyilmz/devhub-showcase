import { cn } from "cn";

export interface ContentTextProps {
  body: string;
  className?: string;
  closing?: string;
  title?: string;
}

export function ContentText({ title, body, closing, className }: ContentTextProps) {
  return (
    <div
      className={cn(
        "grid w-full min-w-0 gap-sm text-foreground whitespace-pre-line wrap-anywhere",
        className,
      )}
    >
      {title && <p className="m-0 text-sm leading-normal font-medium">{title}</p>}
      <p className="m-0 text-base leading-normal">{body}</p>
      {closing && <p className="m-0 text-base leading-normal text-muted-foreground">{closing}</p>}
    </div>
  );
}
