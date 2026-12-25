import { cn } from "../../styles/cn";
import { Typography } from "../../typography/typography";

export interface ContentTextProps {
  body: string;
  className?: string;
  closing?: string;
  title?: string;
}

/** Group a title, body and optional closing paragraph. */
export function ContentText({ title, body, closing, className }: ContentTextProps) {
  return (
    <div
      className={cn(
        "grid w-full min-w-0 gap-sm text-foreground whitespace-pre-line wrap-anywhere",
        className,
      )}
    >
      {title && (
        <Typography as="p" className="m-0 text-sm leading-normal font-medium" variant="inherit">
          {title}
        </Typography>
      )}
      <Typography as="p" className="m-0 text-base leading-normal" variant="inherit">
        {body}
      </Typography>
      {closing && (
        <Typography
          as="p"
          className="m-0 text-base leading-normal text-muted-foreground"
          variant="inherit"
        >
          {closing}
        </Typography>
      )}
    </div>
  );
}
