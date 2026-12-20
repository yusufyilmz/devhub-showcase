import { Card } from "@mydevstudio/ui/card";

import { SkillItem } from "./SkillItem";

export function CategoryCard({
  title,
  skills,
}: {
  title: string;
  skills: readonly { id: string; name: string | null; experienceYear?: string | null }[];
}) {
  return (
    <Card
      backdrop="accent"
      className="grid h-full min-w-0 content-start gap-md border-border/70 p-md @lg:p-lg"
      interaction="static"
      layout="plain"
    >
      <h3 className="m-0 border-b border-border/70 pb-s text-lg font-semibold text-card-foreground wrap-anywhere">
        {title}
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
}
