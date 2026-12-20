import { profile as fallback, getPortfolioCopy } from "@internal/types";
import { Button } from "@mydevstudio/ui/button";
import { Tooltip, TooltipContent, TooltipTrigger } from "@mydevstudio/ui/tooltip";

import { SocialIcon } from "./SocialIcon";
import { socialLinksStyles } from "./styles";
import type { SocialLinksOptions } from "./types";

export const SocialLinks = ({ profile = fallback }: SocialLinksOptions) => {
  const text = getPortfolioCopy(profile.portfolioLanguage);
  return (
    <div className={socialLinksStyles.element1}>
      {profile.linkedin && (
        <Tooltip>
          <TooltipTrigger asChild>
            <Button
              aria-label="LinkedIn"
              className="size-10 rounded-full p-0 [&_svg]:size-6"
              href={profile.linkedin}
              rel="noopener noreferrer"
              target="_blank"
              variant="outline"
            >
              <SocialIcon kind="linkedin" />
            </Button>
          </TooltipTrigger>
          <TooltipContent>LinkedIn</TooltipContent>
        </Tooltip>
      )}

      {profile.email && (
        <Tooltip>
          <TooltipTrigger asChild>
            <Button
              aria-label={text.email}
              className="size-10 rounded-full p-0 [&_svg]:size-6"
              href={`mailto:${profile.email}`}
              rel="noopener noreferrer"
              target="_blank"
              variant="outline"
            >
              <SocialIcon kind="email" />
            </Button>
          </TooltipTrigger>
          <TooltipContent>{text.email}</TooltipContent>
        </Tooltip>
      )}

      {profile.github && (
        <Tooltip>
          <TooltipTrigger asChild>
            <Button
              aria-label="GitHub"
              className="size-10 rounded-full p-0 [&_svg]:size-6"
              href={profile.github}
              rel="noopener noreferrer"
              target="_blank"
              variant="outline"
            >
              <SocialIcon kind="github" />
            </Button>
          </TooltipTrigger>
          <TooltipContent>GitHub</TooltipContent>
        </Tooltip>
      )}
      {profile.phone && (
        <Tooltip>
          <TooltipTrigger asChild>
            <Button
              aria-label={text.phone}
              className="size-10 rounded-full p-0 [&_svg]:size-6"
              href={`tel:${profile.phone.replaceAll(" ", "")}`}
              rel="noopener noreferrer"
              target="_blank"
              variant="outline"
            >
              <SocialIcon kind="phone" />
            </Button>
          </TooltipTrigger>
          <TooltipContent>{text.phone}</TooltipContent>
        </Tooltip>
      )}
    </div>
  );
};
