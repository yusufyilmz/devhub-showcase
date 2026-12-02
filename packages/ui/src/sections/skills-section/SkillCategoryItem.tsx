import type React from "react";

import { capitalizeFirstLetter } from "@shared/utils";

import { Card } from "../../cards";
import { SkillItem } from "./SkillItem";
import type { SkillCategoryItemProps } from "./types";

export const SkillCategoryItem: React.FC<SkillCategoryItemProps> = ({ name, skills }) => {
  return (
    <Card
      className="grid h-full min-w-0 content-start gap-md border-border/70 p-md @lg:p-lg"
      interaction="static"
      layout="plain"
      surface="portfolio"
      variant="gradient"
    >
      <h3 className="m-0 border-b border-border/70 pb-s text-lg font-semibold text-card-foreground wrap-anywhere">
        {capitalizeFirstLetter(name)}
      </h3>
      <div className="flex min-w-0 flex-wrap gap-s">
        {skills.map((skill) =>
          skill?.name ? (
            <SkillItem
              experienceYear={skill.experienceYear ?? undefined}
              key={skill.id}
              name={skill.name}
            />
          ) : null,
        )}
      </div>
    </Card>
  );
};
