import type { AuthorableSectionType } from "@internal/types";

import { AboutHeroSection } from "./about-hero-section/AboutHeroSection";
import { AboutSection } from "./about-section/AboutSection";
import { AccordionSection } from "./accordion-section/AccordionSection";
import { BlogPageSection } from "./blog-post/BlogPageSection";
import { CalendarLinkSection } from "./booking-link/CalendarLinkSection";
import { CareersSection } from "./careers-section/CareersSection";
import { ClientsSection } from "./clients/ClientsSection";
import { ContactFormSection } from "./contact-form/ContactFormSection";
import { ContactInfoSection } from "./contact-information/ContactInfoSection";
import { AwardsSection } from "./credentials-and-recognition/AwardsSection";
import { CTASection } from "./cta/CTASection";
import { CustomSection } from "./custom-content/CustomSection";
import { DashboardSection } from "./dashboard-summary/DashboardSection";
import { FAQSection } from "./faq/FAQSection";
import { FeaturesSection } from "./features/FeaturesSection";
import { GalleryGridSection } from "./gallery/GalleryGridSection";
import { HeadingSection } from "./heading/HeadingSection";
import { HeroSection } from "./hero-section/HeroSection";
import { HowToSection } from "./how-to/HowToSection";
import { InstagramSection } from "./instagram-section/InstagramSection";
import { LegalTextSection } from "./legal-text/LegalTextSection";
import { MapSection } from "./map-section/MapSection";
import { MenuSection } from "./menu/MenuSection";
import { NewsletterSection } from "./newsletter/NewsletterSection";
import { PinterestSection } from "./pinterest-section/PinterestSection";
import { PlansSection } from "./plans-section/PlansSection";
import { PostsGridSection } from "./posts-grid/PostsGridSection";
import { PricingSection } from "./pricing-section/PricingSection";
import { ShopItemsSection } from "./product-grid/ShopItemsSection";
import { ProfileSection } from "./profile/ProfileSection";
import { ProjectsSectionPresentation } from "./projects-section/ProjectsSection";
import { PropertySection } from "./property-listings/PropertySection";
import { QuickstartSection } from "./quickstart/QuickstartSection";
import { TextSection } from "./rich-text/TextSection";
import { ServicesSection } from "./services/ServicesSection";
import { ShowcaseSection } from "./showcase/ShowcaseSection";
import { SocialLinksSection } from "./social-links/SocialLinksSection";
import { StatsSection } from "./stats/StatsSection";
import { StudiesSection } from "./studies-section/StudiesSection";
import { TabsSection } from "./tabbed-section/TabsSection";
import { TableOfContentsSection } from "./table-of-contents/TableOfContentsSection";
import { TeamSection } from "./team/TeamSection";
import { TechnicalSkillsSection } from "./technical-skills-section/TechnicalSkillsSection";
import { TestimonialsSection } from "./testimonials/TestimonialsSection";
import { TimelineSection } from "./timeline/TimelineSection";
import type { SectionProps } from "./types";
import { VideoSection } from "./video-section/VideoSection";
import { WorkExperienceSection } from "./work-experience-section/WorkExperienceSection";
import { YouTubeSection } from "./youtube-section/YouTubeSection";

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
} satisfies Record<AuthorableSectionType, (props: SectionProps) => React.ReactNode>;
export function RenderSection(props: SectionProps) {
  const type = props.section.sectionType;
  if (!type) throw new Error("Choose a registered section type");
  const Component = sectionRenderers[type];
  return <Component {...props} />;
}
