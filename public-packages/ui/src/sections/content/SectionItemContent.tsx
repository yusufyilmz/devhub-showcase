import { getSocialWork } from "../../displays/media/social-work";
import { safeLink as isWebLink } from "../../utils/safe-link";
import { presenterStyles } from "../styles";
import type { ItemContentOptions } from "../types";
import { ItemMedia } from "./ItemMedia";

export function SectionItemContent({
  item,
  quote = false,
  video = false,
  language,
  hideLink = false,
  hideMedia = false,
  hideMetadata = false,
}: ItemContentOptions) {
  const prose = item.body
    .split(/\n\s*\n/)
    .filter(Boolean)
    .map((paragraph, index) => (
      // biome-ignore lint/suspicious/noArrayIndexKey: paragraphs are split from text in order; the text has no stable id.
      <p className="whitespace-pre-line" key={`${item.id}-${index}`}>
        {paragraph}
      </p>
    ));
  return (
    <>
      {!hideMedia && <ItemMedia item={item} language={language} video={video} />}
      {!hideMetadata && item.value && <p className={presenterStyles.value}>{item.value}</p>}
      {!hideMetadata && item.period && <p className={presenterStyles.period}>{item.period}</p>}
      {quote ? <blockquote>{prose}</blockquote> : prose}
      {item.details?.length ? (
        <ul>
          {item.details.map((detail, index) => (
            // biome-ignore lint/suspicious/noArrayIndexKey: detail lines are a positional list with no id.
            <li key={`${item.id}-detail-${index}`}>{detail}</li>
          ))}
        </ul>
      ) : null}
      {item.code && (
        <pre>
          <code>{item.code}</code>
        </pre>
      )}
      {!hideLink && isWebLink(item.url) && !getSocialWork(item.url) && (
        <a href={item.url}>{item.title} ↗</a>
      )}
    </>
  );
}
