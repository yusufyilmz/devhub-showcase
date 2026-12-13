import { profile as fallback, getPortfolioCopy } from "@shared/types";

import { IconButtonWithLink } from "../../../actions";
import { Tooltip, TooltipContent, TooltipTrigger } from "../../../core/tooltip";
import { EmailIcon, GitHubIcon, LinkedInIcon, PhoneIcon } from "../../../icons";
import { socialLinksStyles } from "./styles";
import type { SocialLinksOptions } from "./types";

export const SocialLinks = ({ profile = fallback }: SocialLinksOptions) => {
  const text = getPortfolioCopy(profile.portfolioLanguage);
  return (
    <div className={socialLinksStyles.element1}>
      {profile.linkedin && (
        <Tooltip>
          <TooltipTrigger asChild>
            <IconButtonWithLink href={profile.linkedin} label="LinkedIn">
              <LinkedInIcon fontSize="medium" />
            </IconButtonWithLink>
          </TooltipTrigger>
          <TooltipContent>LinkedIn</TooltipContent>
        </Tooltip>
      )}

      {profile.email && (
        <Tooltip>
          <TooltipTrigger asChild>
            <IconButtonWithLink href={`mailto:${profile.email}`} label={text.email}>
              <EmailIcon fontSize="medium" />
            </IconButtonWithLink>
          </TooltipTrigger>
          <TooltipContent>{text.email}</TooltipContent>
        </Tooltip>
      )}

      {profile.github && (
        <Tooltip>
          <TooltipTrigger asChild>
            <IconButtonWithLink href={profile.github} label="GitHub">
              <GitHubIcon fontSize="medium" />
            </IconButtonWithLink>
          </TooltipTrigger>
          <TooltipContent>GitHub</TooltipContent>
        </Tooltip>
      )}
      {profile.phone && (
        <Tooltip>
          <TooltipTrigger asChild>
            <IconButtonWithLink
              href={`tel:${profile.phone.replaceAll(" ", "")}`}
              label={text.phone}
            >
              <PhoneIcon fontSize="medium" />
            </IconButtonWithLink>
          </TooltipTrigger>
          <TooltipContent>{text.phone}</TooltipContent>
        </Tooltip>
      )}
    </div>
  );
};
