import "./team-section.css";

import type { ReactNode } from "react";

import { getNameInitials } from "@shared/config";

import { Card } from "../../../cards";
import { Avatar, AvatarFallback, AvatarImage } from "../../../core/avatar";
import { isSectionImage } from "../../../display/media/iis-section-image";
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
        <Avatar className="team-identity-portrait">
          {isSectionImage(imageUrl) && <AvatarImage alt="" loading="lazy" src={imageUrl} />}
          <AvatarFallback aria-hidden="true" />
          <span aria-hidden="true" className="team-identity-initials">
            {initials ?? getNameInitials(name)}
          </span>
        </Avatar>
        <div className="team-identity-copy">
          {role && <p className="team-identity-role">{role}</p>}
          <h3 className="text-[1.625rem] font-semibold tracking-tight text-foreground">{name}</h3>
          {bio}
        </div>
      </article>
    </Card>
  );
}
