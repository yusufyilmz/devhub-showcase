import "./team-section.css";

import type { ReactNode } from "react";

import { getNameInitials } from "@internal/types/portfolio";
import { Avatar } from "@mydevstudio/ui/avatar";
import { Card } from "@mydevstudio/ui/card";

import { isSectionImage } from "../content/section-image";
export function MemberPortraitCard({
  name,
  role,
  bio,
  initials,
  imageUrl,
}: {
  name: string;
  role?: string;
  bio?: ReactNode;
  initials?: string;
  imageUrl?: string;
}) {
  return (
    <Card asChild className="team-identity-card" interaction="static" layout="plain">
      <article>
        <Avatar
          alt=""
          aria-hidden="true"
          className="team-identity-portrait"
          initials={initials ?? getNameInitials(name)}
          src={isSectionImage(imageUrl) ? imageUrl : undefined}
        />
        <div className="team-identity-copy">
          {role && <p className="team-identity-role">{role}</p>}
          <h3 className="text-[1.625rem] font-semibold tracking-tight text-foreground">{name}</h3>
          {bio}
        </div>
      </article>
    </Card>
  );
}
