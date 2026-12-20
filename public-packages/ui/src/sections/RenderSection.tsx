import { CareersSection } from "./career/CareersSection";
import { MenuSection } from "./commerce/MenuSection";
import { PropertySection } from "./commerce/PropertySection";
import { ShopItemsSection } from "./commerce/ShopItemsSection";
import { ContactFormSection } from "./contact/ContactFormSection";
import { ContactInfoSection } from "./contact/ContactInfoSection";
import { CTASection } from "./contact/CTASection";
import { MapSection } from "./contact/MapSection";
import { NewsletterSection } from "./contact/NewsletterSection";
import { SocialLinksSection } from "./contact/SocialLinksSection";
import { AboutHeroSection } from "./editorial/AboutHeroSection";
import { AboutSection } from "./editorial/AboutSection";
import { BlogPageSection } from "./editorial/BlogPageSection";
import { GalleryGridSection } from "./editorial/GalleryGridSection";
import { HeroSection } from "./editorial/HeroSection";
import { InstagramSection } from "./editorial/InstagramSection";
import { PinterestSection } from "./editorial/PinterestSection";
import { PostsGridSection } from "./editorial/PostsGridSection";
import { TextSection } from "./editorial/TextSection";
import { VideoSection } from "./editorial/VideoSection";
import { YouTubeSection } from "./editorial/YouTubeSection";
import { StudiesSection } from "./education/StudiesSection";
import { CalendarLinkSection } from "./events/CalendarLinkSection";
import { FAQSection } from "./help/FAQSection";
import { HowToSection } from "./help/HowToSection";
import { LegalTextSection } from "./help/LegalTextSection";
import { QuickstartSection } from "./help/QuickstartSection";
import { TableOfContentsSection } from "./help/TableOfContentsSection";
import { ProfileSection } from "./identity/ProfileSection";
import { TeamSection } from "./identity/TeamSection";
import { ProjectsSectionPresentation } from "./portfolio/ProjectsSectionPresentation";
import { ShowcaseSection } from "./portfolio/ShowcaseSection";
import { TechnicalSkillsSection } from "./portfolio/TechnicalSkillsSection";
import { TimelineSection } from "./portfolio/TimelineSection";
import { WorkExperienceSection } from "./portfolio/WorkExperienceSection";
import { DashboardSection } from "./productivity/DashboardSection";
import { FeaturesSection } from "./services/FeaturesSection";
import { PlansSection } from "./services/PlansSection";
import { PricingSection } from "./services/PricingSection";
import { ServicesSection } from "./services/ServicesSection";
import { AccordionSection } from "./structure/AccordionSection";
import { CustomSection } from "./structure/CustomSection";
import { HeadingSection } from "./structure/HeadingSection";
import { TabsSection } from "./structure/TabsSection";
import { AwardsSection } from "./trust/AwardsSection";
import { ClientsSection } from "./trust/ClientsSection";
import { StatsSection } from "./trust/StatsSection";
import { TestimonialsSection } from "./trust/TestimonialsSection";
import type { SectionProps } from "./types";

export const sectionRenderers = {
  about: AboutSection,
  "about-hero": AboutHeroSection,
  accordion: AccordionSection,
  awards: AwardsSection,
  "blog-page": BlogPageSection,
  "calendar-link": CalendarLinkSection,
  careers: CareersSection,
  clients: ClientsSection,
  "contact-form": ContactFormSection,
  "contact-info": ContactInfoSection,
  cta: CTASection,
  custom: CustomSection,
  dashboard: DashboardSection,
  faq: FAQSection,
  features: FeaturesSection,
  "gallery-grid": GalleryGridSection,
  heading: HeadingSection,
  hero: HeroSection,
  "how-to": HowToSection,
  instagram: InstagramSection,
  "legal-text": LegalTextSection,
  map: MapSection,
  menu: MenuSection,
  newsletter: NewsletterSection,
  pinterest: PinterestSection,
  plans: PlansSection,
  "posts-grid": PostsGridSection,
  pricing: PricingSection,
  profile: ProfileSection,
  projects: ProjectsSectionPresentation,
  property: PropertySection,
  quickstart: QuickstartSection,
  services: ServicesSection,
  "shop-items": ShopItemsSection,
  showcase: ShowcaseSection,
  "social-links": SocialLinksSection,
  stats: StatsSection,
  studies: StudiesSection,
  "table-of-contents": TableOfContentsSection,
  tabs: TabsSection,
  team: TeamSection,
  "technical-skills": TechnicalSkillsSection,
  testimonials: TestimonialsSection,
  text: TextSection,
  timeline: TimelineSection,
  video: VideoSection,
  "work-experience": WorkExperienceSection,
  youtube: YouTubeSection,
} satisfies Record<string, (props: SectionProps) => React.ReactNode>;
export function RenderSection(props: SectionProps) {
  const type = props.section.sectionType;
  if (!type) throw new Error("Choose a registered section type");
  const Component = sectionRenderers[type];
  return <Component {...props} />;
}
