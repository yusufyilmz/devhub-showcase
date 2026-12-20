import type { Locale } from "@internal/config/i18n";
import type { PageAction } from "@internal/types";

export type HomeActionProps = { action: PageAction; createHref?: string; locale?: Locale };
