import { PageHeading } from "../../typography/page-heading/PageHeading";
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

function PageHeaderComposition({ variant: _variant, ...props }: PageHeaderCompositionProps) {
  const pageHeading = { role: "app-page", ...props } as const;
  return <PageHeading {...pageHeading} />;
}
