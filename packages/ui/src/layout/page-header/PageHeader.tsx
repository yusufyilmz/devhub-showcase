import { cn } from "cn";

import { pageHeaderStyles } from "./styles";
import type { PageHeaderCompositionProps, PageHeaderProps } from "./types";

export function PageHeader(props: PageHeaderProps) {
  if (props.variant === "composition") return <PageHeaderComposition {...props} />;

  return (
    <div className={pageHeaderStyles.element1}>
      <div className={pageHeaderStyles.element2}>
        <h2 className={pageHeaderStyles.element3}>{props.title}</h2>
        <p className={pageHeaderStyles.element4}>{props.subtitle}</p>
      </div>
    </div>
  );
}

function PageHeaderComposition({
  actions,
  breadcrumb,
  children,
  className,
  heading,
}: PageHeaderCompositionProps) {
  const Heading = `h${heading?.level ?? 2}` as const;

  return (
    <header className={cn(pageHeaderStyles.composition, className)}>
      {breadcrumb && <div className={pageHeaderStyles.breadcrumb}>{breadcrumb}</div>}
      {heading && (
        <div className={pageHeaderStyles.heading}>
          {heading.eyebrow && <p className={pageHeaderStyles.eyebrow}>{heading.eyebrow}</p>}
          <Heading className={pageHeaderStyles.title}>{heading.title}</Heading>
          {heading.description && (
            <p className={pageHeaderStyles.description}>{heading.description}</p>
          )}
        </div>
      )}
      {children}
      {actions && <div className={pageHeaderStyles.actions}>{actions}</div>}
    </header>
  );
}
