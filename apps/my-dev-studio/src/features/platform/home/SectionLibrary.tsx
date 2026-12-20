import { format, getMessages, type Locale } from "@internal/config/i18n";
import {
  SectionCatalogPreview,
  sectionExamples,
} from "@internal/pageforge/portfolio/section-catalog";
import {
  authorableSections,
  authorableSectionTypes,
  type CustomSection,
  type PageAction,
} from "@internal/types";
import { LibraryPicker } from "@mydevstudio/ui/library-picker";

import { SectionGallery } from "./SectionGallery";
import { SectionVariantPreview } from "./SectionVariantPreview";
import { HomeLibrarySection } from "./sections/HomeLibrarySection";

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

/** Featured fixtures first, then every other registered example, each with its layouts. */
function libraryExamples(label: string, previewLabel: string) {
  const featured = samples.map((section) => {
    const exampleId = section.sectionType ?? "custom";
    return {
      content: <SectionVariantPreview exampleId={exampleId} label={label} section={section} />,
      description: section.title,
      id: exampleId,
      previewLabel: format(previewLabel, { title: authorableSections[exampleId].name }),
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
        previewLabel: format(previewLabel, { title: name }),
        thumbnail: <SectionCatalogPreview type={id} />,
        title: name,
      })),
  ];
}

export function SectionLibrary({ action, locale }: { action: PageAction; locale: Locale }) {
  const {
    homeLanding,
    homeLibrarySection: { picker },
  } = getMessages(locale).home;
  return (
    <HomeLibrarySection action={action} count={authorableSectionTypes.length} locale={locale}>
      <LibraryPicker
        className="home-library-demo"
        emptyMessage={picker.empty}
        filterLabel={picker.filter}
        footer={picker.note}
        items={libraryExamples(homeLanding.variants, picker.previewLabel)}
        previewTitle={picker.previewTitle}
        resultsLabel={picker.results}
      />
      <div className="mt-md flex justify-center">
        <SectionGallery />
      </div>
    </HomeLibrarySection>
  );
}
