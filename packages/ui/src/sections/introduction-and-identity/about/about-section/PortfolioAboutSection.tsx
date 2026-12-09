"use client";

import { useState } from "react";

import { useMessages } from "@shared/i18n/react";

import { IconButton } from "../../../../actions";
import { List, ListItem, Typography } from "../../../../display";
import { InfoIcon } from "../../../../icons";
import { Popover, PopoverContent, PopoverTrigger } from "../../../../overlays";
import { portfolioAboutSectionStyles } from "./styles";

export const PortfolioAboutSection = () => {
  const { portfolioAboutSection } = useMessages().sections;
  const [anchorEl, setAnchorEl] = useState<null | HTMLElement>(null);

  const handlePopoverOpen = (event: React.MouseEvent<HTMLElement>) => {
    setAnchorEl(event.currentTarget);
  };

  const handlePopoverClose = () => {
    setAnchorEl(null);
  };

  const open = Boolean(anchorEl);
  const id = open ? "about-popover" : undefined;

  return (
    <div className={portfolioAboutSectionStyles.element1}>
      <Popover open={open}>
        <PopoverTrigger asChild>
          <IconButton
            aria-haspopup="true"
            aria-label={portfolioAboutSection.aboutProject}
            className={portfolioAboutSectionStyles.element2}
            onMouseEnter={handlePopoverOpen}
            onMouseLeave={handlePopoverClose}
          >
            <InfoIcon />
          </IconButton>
        </PopoverTrigger>
        <PopoverContent className={portfolioAboutSectionStyles.element3} id={id} side="bottom">
          <section className={portfolioAboutSectionStyles.element4} id="about-development">
            <Typography variant="h5">{portfolioAboutSection.title}</Typography>
            <Typography variant="body1">{portfolioAboutSection.description}</Typography>
            <List className={portfolioAboutSectionStyles.element5}>
              {portfolioAboutSection.technologies.map((tech) => (
                <ListItem className={portfolioAboutSectionStyles.element6} key={tech.details}>
                  <Typography variant="body2">
                    <strong>{tech.name}:</strong> {tech.details}
                  </Typography>
                </ListItem>
              ))}
            </List>
            <Typography variant="body1">{portfolioAboutSection.conclusion}</Typography>
          </section>
        </PopoverContent>
      </Popover>
    </div>
  );
};
