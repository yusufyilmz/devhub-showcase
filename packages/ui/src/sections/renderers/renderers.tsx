import type { AuthorableSectionType } from "@shared/types";

import { MenuSection } from "../commerce-and-catalogs/menu/MenuSection";
import { ShopItemsSection } from "../commerce-and-catalogs/product-grid/ShopItemsSection";
import { PropertySection } from "../commerce-and-catalogs/property-listings/PropertySection";
import { ContactFormSection } from "../contact-and-conversion/contact-form/ContactFormSection";
import { ContactInfoSection } from "../contact-and-conversion/contact-information/ContactInfoSection";
import { CTASection } from "../contact-and-conversion/cta/CTASection";
import { NewsletterSection } from "../contact-and-conversion/newsletter/NewsletterSection";
import { SocialLinksSection } from "../contact-and-conversion/social-links/SocialLinksSection";
import { CalendarLinkSection } from "../events-and-booking/booking-link/CalendarLinkSection";
import { FAQSection } from "../help-and-reference/faq/FAQSection";
import { HowToSection } from "../help-and-reference/how-to/HowToSection";
import { LegalTextSection } from "../help-and-reference/legal-text/LegalTextSection";
import { QuickstartSection } from "../help-and-reference/quickstart/QuickstartSection";
import { TableOfContentsSection } from "../help-and-reference/table-of-contents/TableOfContentsSection";
import { AboutSection } from "../introduction-and-identity/about/about-section/AboutSection";
import { AboutHeroSection } from "../introduction-and-identity/hero/about-hero-section/AboutHeroSection";
import { HeroSection } from "../introduction-and-identity/hero/hero-section/HeroSection";
import { ProfileSection } from "../introduction-and-identity/profile/ProfileSection";
import { TeamSection } from "../introduction-and-identity/team/TeamSection";
import { CareersSection } from "../jobs-and-career/job-listings/careers-section/CareersSection";
import { MapSection } from "../map-section/MapSection";
import { BlogPageSection } from "../media-and-editorial/blog-post/BlogPageSection";
import { GalleryGridSection } from "../media-and-editorial/gallery/GalleryGridSection";
import { PostsGridSection } from "../media-and-editorial/posts-grid/PostsGridSection";
import { ShowcaseSection } from "../media-and-editorial/showcase/ShowcaseSection";
import { InstagramSection } from "../media-and-editorial/social-feed/instagram-section/InstagramSection";
import { PinterestSection } from "../media-and-editorial/social-feed/pinterest-section/PinterestSection";
import { VideoSection } from "../media-and-editorial/video/video-section/VideoSection";
import { YouTubeSection } from "../media-and-editorial/video/youtube-section/YouTubeSection";
import { StudiesSection } from "../portfolio-and-resume/education/studies-section/StudiesSection";
import { WorkExperienceSection } from "../portfolio-and-resume/experience/work-experience-section/WorkExperienceSection";
import { ProjectsSectionPresentation } from "../portfolio-and-resume/projects/projects-section/ProjectsSection";
import { TechnicalSkillsSection } from "../portfolio-and-resume/skills-and-expertise/technical-skills-section/TechnicalSkillsSection";
import { TimelineSection } from "../portfolio-and-resume/timeline/TimelineSection";
import { FeaturesSection } from "../services-and-pricing/features/FeaturesSection";
import { PlansSection } from "../services-and-pricing/pricing-and-plans/plans-section/PlansSection";
import { PricingSection } from "../services-and-pricing/pricing-and-plans/pricing-section/PricingSection";
import { ServicesSection } from "../services-and-pricing/services/ServicesSection";
import { AccordionSection } from "../structure-and-composition/accordion-section/AccordionSection";
import { CustomSection } from "../structure-and-composition/custom-content/CustomSection";
import { HeadingSection } from "../structure-and-composition/heading/HeadingSection";
import { TextSection } from "../structure-and-composition/rich-text/TextSection";
import { TabsSection } from "../structure-and-composition/tabbed-section/TabsSection";
import { DashboardSection } from "../tasks-and-productivity/dashboard-summary/DashboardSection";
import { ClientsSection } from "../trust-and-social-proof/clients/ClientsSection";
import { AwardsSection } from "../trust-and-social-proof/credentials-and-recognition/AwardsSection";
import { StatsSection } from "../trust-and-social-proof/stats/StatsSection";
import { TestimonialsSection } from "../trust-and-social-proof/testimonials/TestimonialsSection";
import type { SectionProps } from "../types";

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
