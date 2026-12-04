/** Adapted from Once UI (MIT). Copyright (c) 2024-2025 Once UI. */
import { logoCloudStyles } from "./styles";
import type { LogoCloudOptions } from "./types";
export function LogoCloud({ logos }: LogoCloudOptions) {
  return (
    <ul className={logoCloudStyles.element1}>
      {logos.map((logo) => (
        <li className={logoCloudStyles.element2} key={logo.src}>
          {logo.href ? (
            <a href={logo.href}>
              {/* biome-ignore lint/performance/noImgElement: caller supplied logo with unknown dimensions. */}
              <img alt={logo.alt} className={logoCloudStyles.element3} src={logo.src} />
            </a>
          ) : (
            // biome-ignore lint/performance/noImgElement: caller supplied logo with unknown dimensions.
            <img alt={logo.alt} className={logoCloudStyles.element4} src={logo.src} />
          )}
        </li>
      ))}
    </ul>
  );
}
