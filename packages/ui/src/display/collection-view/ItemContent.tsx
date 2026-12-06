import { getSocialWork } from "@shared/config";
import { safeLink } from "@shared/utils";

import { presenterInlineStyle1, presenterStyles } from "../../sections/styles";
import type { ItemContentOptions } from "../../sections/types";
import { ItemMedia } from "../media/ItemMedia";

export function ItemContent({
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
      <p key={`${item.id}-${index}`} style={presenterInlineStyle1}>
        {paragraph}
      </p>
    ));
  return (
    <>
      {!hideMedia && <ItemMedia item={item} language={language} video={video} />}
      {!hideMetadata && item.value && <p className={presenterStyles.element2}>{item.value}</p>}
      {!hideMetadata && item.period && <p className={presenterStyles.element3}>{item.period}</p>}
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
      {!hideLink && safeLink(item.url) && !getSocialWork(item.url) && (
        <a href={item.url}>{item.title} ↗</a>
      )}
    </>
  );
}
