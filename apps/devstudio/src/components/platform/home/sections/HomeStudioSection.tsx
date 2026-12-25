import { getMessages, type Locale, type Messages } from "@internal/config/i18n";
import { FeatureBlock, FeatureVisual } from "@mystudio/ui/feature-block";

type StudioCopy = Messages["home"]["homeLanding"]["studio"];
type StudioCardId = StudioCopy["cards"][number]["id"];

/** One focal product cue per card. */
function cardVisual(copy: StudioCopy, id: StudioCardId) {
  switch (id) {
    case "pageforge":
      return <FeatureVisual kind="editor" sections={copy.sections} />;
    case "portfolio":
      return <FeatureVisual kind="document" label="CV" />;
    case "themes":
      return <FeatureVisual kind="themes" themes={["studio", "paper", "graphite", "bloom"]} />;
    case "sections":
      return <FeatureVisual items={copy.sections} kind="chips" />;
    case "fitness":
      return <FeatureVisual items={copy.agenda} kind="agenda" />;
    default:
      return (
        <FeatureVisual
          base="mydevstudio.vercel.app/"
          kind="address"
          label={copy.draft}
          path="yourname"
        />
      );
  }
}

export function HomeStudioSection({
  hrefs,
  locale = "en",
}: {
  /** Destination per card. A card without one shows no link. */
  hrefs: Partial<Record<StudioCardId, string>>;
  locale?: Locale;
}) {
  const { studio } = getMessages(locale).home.homeLanding;
  return (
    <FeatureBlock
      accent={studio.accent}
      cards={studio.cards.map((card) => {
        const href = hrefs[card.id];
        return {
          brief: card.brief,
          details: card.details,
          id: `studio-${card.id}`,
          label: card.label,
          link: href ? { href, label: `${studio.view} ${card.label}` } : undefined,
          title: card.title,
          visual: cardVisual(studio, card.id),
        };
      })}
      description={studio.description}
      eyebrow={studio.eyebrow}
      headingId="features-title"
      id="features"
      title={studio.title}
    />
  );
}
