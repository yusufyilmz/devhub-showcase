"use client";

import "./home.css";

import Image from "next/image";
import type { CSSProperties } from "react";

import {
  getPortfolioThemeVariables,
  getPreviewAccent,
  getThemePalette,
  type PortfolioAccentId,
  type PortfolioTheme,
  portfolioAccentIds,
  portfolioAccents,
  portfolioThemes,
} from "@internal/types";
import { getNameInitials } from "@internal/types/portfolio";
import { Button } from "@mydevstudio/ui/button";
import { SitePreview } from "@mydevstudio/ui/site-preview";

import { usePreviewTheme } from "./PreviewTheme";

const views = ["Portfolio", "CV"] as const;
function themeSwatchColor(id: PortfolioTheme) {
  const theme = portfolioThemes.find((item) => item.id === id);
  const palette = getThemePalette(id, theme?.swatch ?? "dark");
  return {
    backgroundColor: `rgb(${palette.surface.replaceAll(" ", ", ")})`,
    color: `rgb(${palette.text.replaceAll(" ", ", ")})`,
  };
}
function accentSwatchColor(id: PortfolioAccentId) {
  const { dark } = portfolioAccents[id];
  return `rgb(${dark.replaceAll(" ", ", ")})`;
}

export function PortfolioPreview({
  caption = "Your story, two ways",
  controls = true,
  name = "Your name",
  defaultView = "Portfolio",
  themeOverride,
  anchorId = "preview",
}: {
  /** Toolbar label beside the Portfolio/CV tabs. */
  caption?: string;
  /** Show the built-in accent and theme swatches. Hide when a page supplies its own picker. */
  controls?: boolean;
  name?: string;
  defaultView?: (typeof views)[number];
  themeOverride?: PortfolioTheme;
  anchorId?: string;
} = {}) {
  const initials = getNameInitials(name).toLowerCase();
  const { accent, setAccent, setTheme, theme: localTheme } = usePreviewTheme();
  const theme = themeOverride ?? localTheme;
  return (
    <div className="home-preview-theme" style={getPortfolioThemeVariables(theme) as CSSProperties}>
      <SitePreview
        address="mydevstudio.vercel.app/yourname"
        caption={caption}
        className="home-preview-wrap"
        classNames={{
          address: "min-w-0 truncate",
          caption: "home-preview-caption",
          chrome: "home-preview-chrome",
          indicators: "home-window-dots",
          panel: "home-preview-panel",
          tab: "h-auto",
          tabs: "home-preview-tabs group-data-[orientation=horizontal]/tabs:h-auto",
          toolbar: "home-preview-tools",
        }}
        cv={
          <div className="home-sample-cv">
            <div className="home-cv-paper">
              <p className="home-cv-label">YOUR DOWNLOADABLE CV</p>
              <h2>{name}</h2>
              <p>Software engineer</p>
              <div className="home-cv-contact">Your email · Your location · Your website</div>
              <h3>Profile</h3>
              <p>Your professional summary, in your own words.</p>
              <h3>Experience</h3>
              <div className="home-cv-role">
                <strong>Your latest role</strong>
                <span>Present</span>
              </div>
              <p>Your company</p>
              <ul>
                <li>A contribution that made a difference.</li>
                <li>A challenge you helped solve.</li>
                <li>What you built, and why it mattered.</li>
              </ul>
              <h3>Selected projects</h3>
              <strong>A project you’re proud of</strong>
              <p>Your work, the tools you used, and its impact.</p>
              <h3>Skills & education</h3>
              <p>Your expertise and the path that brought you here.</p>
              <div className="home-cv-footnote">One story. Ready for the next opportunity.</div>
            </div>
          </div>
        }
        defaultView={defaultView === "CV" ? "cv" : "portfolio"}
        footer={
          controls && (
            <div className="home-preview-bottom">
              <span>Try an accent</span>
              <fieldset className="home-preview-colors home-preview-accents">
                <legend className="sr-only">Preview accent color</legend>
                {portfolioAccentIds.map((item) => (
                  <Button
                    aria-label={`Preview in ${item}`}
                    aria-pressed={accent === item}
                    className="home-accent"
                    key={item}
                    onClick={() => setAccent(item)}
                    style={{ backgroundColor: accentSwatchColor(item) }}
                    title={item}
                    type="button"
                    unstyled
                  >
                    <span aria-hidden="true">{accent === item ? "✓" : ""}</span>
                  </Button>
                ))}
              </fieldset>
              <fieldset className="home-preview-colors home-preview-themes">
                <legend className="sr-only">Preview theme</legend>
                {portfolioThemes.map((item) => (
                  <Button
                    aria-label={`Preview the ${item.name} theme`}
                    aria-pressed={theme === item.id}
                    className="home-accent"
                    key={item.id}
                    onClick={() => setTheme(item.id)}
                    style={themeSwatchColor(item.id)}
                    title={item.name}
                    type="button"
                    unstyled
                  >
                    <span aria-hidden="true">{theme === item.id ? "✓" : ""}</span>
                  </Button>
                ))}
              </fieldset>
              <span className="home-preview-note">Illustrative preview</span>
            </div>
          )
        }
        frameProps={{
          className: "home-preview-browser",
          "data-portfolio-theme": theme,
          "data-preview-accent": accent,
          style: {
            ...getPreviewAccent(accent),
          } as CSSProperties,
        }}
        id={anchorId || undefined}
        portfolio={(openCv) => (
          <div className="home-sample-site">
            <div className="home-sample-nav">
              <strong>
                {initials}
                <span>.</span>
              </strong>
              <span>About&nbsp;&nbsp; Work&nbsp;&nbsp; Contact</span>
            </div>
            <div className="home-sample-intro">
              <div aria-hidden="true" className="home-sample-avatar">
                {initials}
              </div>
              <p>HELLO, I’M</p>
              <h2>
                {name}
                <span>.</span>
              </h2>
              <p className="home-sample-role">Developer. Designer. A little of both.</p>
              <p className="home-sample-bio">
                A few words about what you do,
                <br />
                and what makes it yours.
              </p>
              <Button onClick={openCv} type="button" unstyled>
                Preview your CV <span aria-hidden="true">↗</span>
              </Button>
            </div>
            <div className="home-sample-work">
              <span>SELECTED WORK</span>
              <span>01 / 02</span>
            </div>
            <div className="home-sample-projects">
              <div>
                <Image
                  alt="Illustrative interface project"
                  className="home-project-art"
                  height={400}
                  loading="eager"
                  src="/examples/atlas-interface.svg"
                  width={600}
                />
                <strong>A project you’re proud of</strong>
                <small>Your craft, in action</small>
              </div>
              <div>
                <Image
                  alt="Illustrative brand identity project"
                  className="home-project-art"
                  height={400}
                  loading="eager"
                  src="/examples/orbit-brand.svg"
                  width={600}
                />
                <strong>Your next great idea</strong>
                <small>A little room to grow</small>
              </div>
            </div>
            <div className="home-sample-footer">
              <span>Built around you.</span>
              <span>GitHub&nbsp; / &nbsp;LinkedIn</span>
            </div>
          </div>
        )}
      />
    </div>
  );
}
