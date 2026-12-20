import type { Locale } from "@shared/i18n";
import type { PageAction } from "@shared/types";

export type HomeActionProps = { action: PageAction; createHref?: string; locale?: Locale };
