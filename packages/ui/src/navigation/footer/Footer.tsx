import "../chrome.css";

import { Slot } from "@radix-ui/react-slot";
import { ArrowUpRight } from "lucide-react";

import { profile as fallback, getNameInitials, getPortfolioCopy } from "@shared/config";
import { getMessages, type Locale } from "@shared/i18n";

import { Brand } from "../brand";
import { footerStyles } from "./styles";
import type { FooterOptions } from "./types";

/** The MyDevStudio block from the home footer, for user pages. */
export function FooterPlatform({ locale = "en" }: { locale?: Locale }) {
  const { homeFooter } = getMessages(locale).home;
  return (
    <>
      <Brand />
      <p>{homeFooter.description}</p>
      <a className="inline-flex items-center gap-1 whitespace-nowrap" href="/login">
        {homeFooter.createWebsite}
        <ArrowUpRight aria-hidden="true" size={14} />
      </a>
    </>
  );
}

export function Footer({
  profile = fallback,
  asChild = false,
  children,
  brand,
  description,
  groups,
  credit,
  navigationLabel = "Footer navigation",
  platform,
}: FooterOptions) {
  if (asChild) return <Slot>{children}</Slot>;
  if (brand && !groups?.length && !platform) {
    return (
      <footer className={footerStyles.compact}>
        {brand}
        {credit}
      </footer>
    );
  }
  if (brand) {
    return (
      <footer className={footerStyles.platform}>
        <div className={platform ? footerStyles.innerSplit : footerStyles.inner}>
          <div className={footerStyles.brand}>
            {brand}
            {description && <p>{description}</p>}
          </div>
          {groups?.length ? (
            <nav aria-label={navigationLabel} className={footerStyles.navigation}>
              {groups.map(({ title, links }) => (
                <div key={title}>
                  <h2>{title}</h2>
                  <ul>
                    {links.map(({ href, label, external }) => (
                      <li key={href}>
                        <a
                          href={href}
                          rel={external ? "noopener noreferrer" : undefined}
                          target={external ? "_blank" : undefined}
                        >
                          {label}
                        </a>
                      </li>
                    ))}
                  </ul>
                </div>
              ))}
            </nav>
          ) : null}
          {platform ? <aside className={footerStyles.brand}>{platform}</aside> : null}
          {credit && <p className={footerStyles.credit}>{credit}</p>}
        </div>
      </footer>
    );
  }
  const text = getPortfolioCopy(profile.portfolioLanguage);
  return (
    <footer className={footerStyles.element1}>
      <div>
        <a className={footerStyles.element2} href="#summary">
          {getNameInitials(profile.name)}
          <span>.</span>
        </a>
        <p>{text.footer}</p>
      </div>
      <div>
        {profile.github && (
          <a href={profile.github} rel="noopener noreferrer" target="_blank">
            GitHub ↗
          </a>
        )}
        <a href="/login">{text.createCv}</a>
        <p>
          © {new Date().getFullYear()} {profile.name}
        </p>
      </div>
      {platform ? <aside className={footerStyles.brand}>{platform}</aside> : null}
    </footer>
  );
}
