import { authorableSections, authorableSectionTypes, type CustomSection } from "@shared/config";
import { format, getMessages, type Locale } from "@shared/i18n";

import { StudioButton } from "../../buttons/studio-button";
import { Card } from "../../cards";
import { LibraryPicker } from "../live-section-preview/library-picker";
import { sectionExamples } from "../live-section-preview/preview-examples";
import { SectionCatalogPreview } from "../live-section-preview/section-catalog-preview";
import { SectionGallery } from "../live-section-preview/section-gallery";
import { Section } from "../section";
import { type CardButton, cardButton } from "./card-buttons";
import { SectionVariantPreview } from "./section-variants";
import { libraryStyles, pricingStyles } from "./styles";
import type { HomeLibrarySectionOptions } from "./types";

type LibraryCard = {
  articleClass?: string;
  button: CardButton;
  buttonClass: string;
  description?: string;
  eyebrow: string;
  eyebrowAs?: "span";
  eyebrowClass: string;
  id: string;
  note?: string;
  title: string;
  points?: readonly string[];
  variant?: "link" | "outline";
};

const samples: CustomSection[] = [
  {
    id: "custom-home-services",
    items: [
      {
        body: "From a first idea to a clear visual story.",
        id: "strategy",
        title: "Creative direction",
        url: "",
      },
      {
        body: "Thoughtful websites and products built around people.",
        id: "build",
        title: "Digital experiences",
        url: "",
      },
    ],
    renderer: "cards",
    sectionType: "services",
    title: "Make room for what you do",
    visible: true,
  },
  {
    id: "custom-home-timeline",
    items: [
      {
        body: "Building brands for people with a point of view.",
        id: "now",
        period: "2024 · Present",
        title: "Independent designer",
        url: "",
      },
      {
        body: "A chapter of learning, making and growing.",
        id: "before",
        period: "2021 · 2024",
        title: "Studio collaborator",
        url: "",
      },
    ],
    renderer: "timeline",
    sectionType: "timeline",
    title: "Show the journey",
    visible: true,
  },
  {
    id: "custom-home-gallery",
    items: [
      {
        body: "A fictional brand exploration.",
        id: "orbit",
        imageUrl: "/examples/orbit-brand.svg",
        title: "Orbit identity",
        url: "",
      },
      {
        body: "A fictional digital studio concept.",
        id: "atelier",
        imageUrl: "/examples/atlas-interface.svg",
        title: "Atelier website",
        url: "",
      },
    ],
    renderer: "gallery",
    sectionType: "gallery-grid",
    title: "Let the work speak",
    visible: true,
  },
  {
    id: "custom-home-faq",
    items: [
      {
        body: "Start with a conversation about your goals and ideas.",
        id: "collaboration",
        title: "How do we start working together?",
        url: "",
      },
      {
        body: "Listen, explore, build and refine together.",
        id: "approach",
        title: "What is your approach?",
        url: "",
      },
    ],
    renderer: "accordion",
    sectionType: "faq",
    title: "A little more context",
    visible: true,
  },
];

/** Card layout stays in code; copy comes from the catalog. */
function libraryCards(locale: Locale): LibraryCard[] {
  const { cards } = getMessages(locale).home.homeLibrarySection;
  return [
    {
      articleClass: pricingStyles.element5,
      button: "cv",
      buttonClass: libraryStyles.element8,
      description: cards.cvImport.description,
      eyebrow: cards.cvImport.eyebrow,
      eyebrowAs: "span",
      eyebrowClass: libraryStyles.element7,
      id: "cv-import",
      note: cards.cvImport.note,
      title: cards.cvImport.title,
    },
    {
      articleClass: pricingStyles.element5,
      button: "templates",
      buttonClass: libraryStyles.element11,
      description: cards.templates.description,
      eyebrow: cards.templates.eyebrow,
      eyebrowAs: "span",
      eyebrowClass: libraryStyles.element10,
      id: "templates",
      points: cards.templates.points,
      title: cards.templates.title,
      variant: "link",
    },
  ];
}

/** Featured fixtures first, then every other registered example, each with its layouts. */
function libraryExamples(label: string) {
  const featured = samples.map((section) => {
    const exampleId = section.sectionType ?? "custom";
    return {
      content: <SectionVariantPreview exampleId={exampleId} label={label} section={section} />,
      description: section.title,
      id: exampleId,
      thumbnail: <SectionCatalogPreview type={exampleId} />,
      title: authorableSections[exampleId].name,
    };
  });
  const featuredIds = new Set<string>(featured.map(({ id }) => id));
  return [
    ...featured,
    ...sectionExamples
      .filter(({ id }) => !featuredIds.has(id))
      .map(({ id, name, description }) => ({
        content: <SectionVariantPreview exampleId={id} label={label} />,
        description,
        id,
        thumbnail: <SectionCatalogPreview type={id} />,
        title: name,
      })),
  ];
}

export function HomeLibrarySection({ action, locale = "en" }: HomeLibrarySectionOptions) {
  const { homeLibrarySection } = getMessages(locale).home;
  const labels = getMessages(locale).home.homePricingSection.buttons;
  return (
    <Section asChild>
      <section
        aria-labelledby="library-title"
        className={libraryStyles.element1}
        id="section-library"
      >
        <div className={libraryStyles.element2}>
          <div className={libraryStyles.element3}>
            <p className={libraryStyles.element4}>{homeLibrarySection.eyebrow}</p>
            <h2 id="library-title">
              {homeLibrarySection.title1}
              <br />
              <span>{homeLibrarySection.title2}</span>
            </h2>
            <p>
              {format(homeLibrarySection.description, { count: authorableSectionTypes.length })}
            </p>
          </div>
          <div className={libraryStyles.element5}>
            <strong>
              {authorableSectionTypes.length}
              <span>{homeLibrarySection.sectionTypes}</span>
            </strong>
            <p>{homeLibrarySection.sectionTypesNote}</p>
            <span>{homeLibrarySection.sectionTypesSteps}</span>
          </div>
        </div>
        <LibraryPicker items={libraryExamples(getMessages(locale).home.homeLanding.variants)} />
        <div className="mt-md flex justify-center">
          <SectionGallery />
        </div>
        <div className={libraryStyles.element6}>
          {libraryCards(locale).map((card) => {
            const button = cardButton(card.button, action, labels);
            return (
              <Card asChild key={card.id} layout="plain" surface="portfolio">
                <article className={card.articleClass}>
                  {card.eyebrowAs === "span" ? (
                    <span className={card.eyebrowClass}>{card.eyebrow}</span>
                  ) : (
                    <p className={card.eyebrowClass}>{card.eyebrow}</p>
                  )}
                  <h3>{card.title}</h3>
                  {card.description ? <p>{card.description}</p> : null}
                  <StudioButton
                    className={card.buttonClass}
                    href={button.href}
                    variant={card.variant}
                  >
                    {button.label}
                  </StudioButton>
                  {card.note ? <p className={libraryStyles.element9}>{card.note}</p> : null}
                </article>
              </Card>
            );
          })}
        </div>
      </section>
    </Section>
  );
}
