import type React from "react";

import { Badge } from "../../feedback/badge";
import type { SkillItemProps } from "./types";

export const SkillItem: React.FC<SkillItemProps> = ({ name, experienceYear }) => {
  return (
    <Badge className="max-w-full min-w-0 shrink whitespace-normal text-start wrap-anywhere">
      {`${name}${experienceYear ? ` (${experienceYear})` : ""}`}
    </Badge>
  );
};
