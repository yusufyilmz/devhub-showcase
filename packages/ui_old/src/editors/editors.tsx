"use client";

import type { AuthorableSectionType } from "@shared/types";

import { MenuSectionEditor } from "../sections/commerce-and-catalogs/menu/MenuSectionEditor";
import { ShopItemsSectionEditor } from "../sections/commerce-and-catalogs/product-grid/ShopItemsSectionEditor";
import { PropertySectionEditor } from "../sections/commerce-and-catalogs/property-listings/PropertySectionEditor";
import { ContactFormSectionEditor } from "../sections/contact-and-conversion/contact-form/ContactFormSectionEditor";
import { ContactInfoSectionEditor } from "../sections/contact-and-conversion/contact-information/ContactInfoSectionEditor";
import { CTASectionEditor } from "../sections/contact-and-conversion/cta/CTASectionEditor";
import { NewsletterSectionEditor } from "../sections/contact-and-conversion/newsletter/NewsletterSectionEditor";
import { SocialLinksSectionEditor } from "../sections/contact-and-conversion/social-links/SocialLinksSectionEditor";
import { CalendarLinkSectionEditor } from "../sections/events-and-booking/booking-link/CalendarLinkSectionEditor";
import { FAQSectionEditor } from "../sections/help-and-reference/faq/FAQSectionEditor";
import { HowToSectionEditor } from "../sections/help-and-reference/how-to/HowToSectionEditor";
import { LegalTextSectionEditor } from "../sections/help-and-reference/legal-text/LegalTextSectionEditor";
import { QuickstartSectionEditor } from "../sections/help-and-reference/quickstart/QuickstartSectionEditor";
import { TableOfContentsSectionEditor } from "../sections/help-and-reference/table-of-contents/TableOfContentsSectionEditor";
import { AboutSectionEditor } from "../sections/introduction-and-identity/about/about-section/AboutSectionEditor";
import { AboutHeroSectionEditor } from "../sections/introduction-and-identity/hero/about-hero-section/AboutHeroSectionEditor";
import { HeroSectionEditor } from "../sections/introduction-and-identity/hero/hero-section/HeroSectionEditor";
import { ProfileSectionEditor } from "../sections/introduction-and-identity/profile/ProfileSectionEditor";
import { TeamSectionEditor } from "../sections/introduction-and-identity/team/TeamSectionEditor";
import { CareersSectionEditor } from "../sections/jobs-and-career/job-listings/careers-section/CareersSectionEditor";
import { MapSectionEditor } from "../sections/map-section/MapSectionEditor";
import { BlogPageSectionEditor } from "../sections/media-and-editorial/blog-post/BlogPageSectionEditor";
import { GalleryGridSectionEditor } from "../sections/media-and-editorial/gallery/GalleryGridSectionEditor";
import { PostsGridSectionEditor } from "../sections/media-and-editorial/posts-grid/PostsGridSectionEditor";
import { ShowcaseSectionEditor } from "../sections/media-and-editorial/showcase/ShowcaseSectionEditor";
import { InstagramSectionEditor } from "../sections/media-and-editorial/social-feed/instagram-section/InstagramSectionEditor";
import { PinterestSectionEditor } from "../sections/media-and-editorial/social-feed/pinterest-section/PinterestSectionEditor";
import { VideoSectionEditor } from "../sections/media-and-editorial/video/video-section/VideoSectionEditor";
import { YouTubeSectionEditor } from "../sections/media-and-editorial/video/youtube-section/YouTubeSectionEditor";
import { StudiesSectionEditor } from "../sections/portfolio-and-resume/education/studies-section/StudiesSectionEditor";
import { WorkExperienceSectionEditor } from "../sections/portfolio-and-resume/experience/work-experience-section/WorkExperienceSectionEditor";
import { ProjectsSectionEditor } from "../sections/portfolio-and-resume/projects/projects-section/ProjectsSectionEditor";
import { TechnicalSkillsSectionEditor } from "../sections/portfolio-and-resume/skills-and-expertise/technical-skills-section/TechnicalSkillsSectionEditor";
import { TimelineSectionEditor } from "../sections/portfolio-and-resume/timeline/TimelineSectionEditor";
import { FeaturesSectionEditor } from "../sections/services-and-pricing/features/FeaturesSectionEditor";
import { PlansSectionEditor } from "../sections/services-and-pricing/pricing-and-plans/plans-section/PlansSectionEditor";
import { PricingSectionEditor } from "../sections/services-and-pricing/pricing-and-plans/pricing-section/PricingSectionEditor";
import { ServicesSectionEditor } from "../sections/services-and-pricing/services/ServicesSectionEditor";
import { AccordionSectionEditor } from "../sections/structure-and-composition/accordion-section/AccordionSectionEditor";
import { CustomSectionEditor } from "../sections/structure-and-composition/custom-content/CustomSectionEditor";
import { HeadingSectionEditor } from "../sections/structure-and-composition/heading/HeadingSectionEditor";
import { TextSectionEditor } from "../sections/structure-and-composition/rich-text/TextSectionEditor";
import { TabsSectionEditor } from "../sections/structure-and-composition/tabbed-section/TabsSectionEditor";
import { DashboardSectionEditor } from "../sections/tasks-and-productivity/dashboard-summary/DashboardSectionEditor";
import { ClientsSectionEditor } from "../sections/trust-and-social-proof/clients/ClientsSectionEditor";
import { AwardsSectionEditor } from "../sections/trust-and-social-proof/credentials-and-recognition/AwardsSectionEditor";
import { StatsSectionEditor } from "../sections/trust-and-social-proof/stats/StatsSectionEditor";
import { TestimonialsSectionEditor } from "../sections/trust-and-social-proof/testimonials/TestimonialsSectionEditor";
import type { SectionEditorProps } from "../sections/types";

export const sectionEditors = {
  about: AboutSectionEditor,
  "about-hero": AboutHeroSectionEditor,
  accordion: AccordionSectionEditor,
  awards: AwardsSectionEditor,
  "blog-page": BlogPageSectionEditor,
  "calendar-link": CalendarLinkSectionEditor,
  careers: CareersSectionEditor,
  clients: ClientsSectionEditor,
  "contact-form": ContactFormSectionEditor,
  "contact-info": ContactInfoSectionEditor,
  cta: CTASectionEditor,
  custom: CustomSectionEditor,
  dashboard: DashboardSectionEditor,
  faq: FAQSectionEditor,
  features: FeaturesSectionEditor,
  "gallery-grid": GalleryGridSectionEditor,
  heading: HeadingSectionEditor,
  hero: HeroSectionEditor,
  "how-to": HowToSectionEditor,
  instagram: InstagramSectionEditor,
  "legal-text": LegalTextSectionEditor,
  map: MapSectionEditor,
  menu: MenuSectionEditor,
  newsletter: NewsletterSectionEditor,
  pinterest: PinterestSectionEditor,
  plans: PlansSectionEditor,
  "posts-grid": PostsGridSectionEditor,
  pricing: PricingSectionEditor,
  profile: ProfileSectionEditor,
  projects: ProjectsSectionEditor,
  property: PropertySectionEditor,
  quickstart: QuickstartSectionEditor,
  services: ServicesSectionEditor,
  "shop-items": ShopItemsSectionEditor,
  showcase: ShowcaseSectionEditor,
  "social-links": SocialLinksSectionEditor,
  stats: StatsSectionEditor,
  studies: StudiesSectionEditor,
  "table-of-contents": TableOfContentsSectionEditor,
  tabs: TabsSectionEditor,
  team: TeamSectionEditor,
  "technical-skills": TechnicalSkillsSectionEditor,
  testimonials: TestimonialsSectionEditor,
  text: TextSectionEditor,
  timeline: TimelineSectionEditor,
  video: VideoSectionEditor,
  "work-experience": WorkExperienceSectionEditor,
  youtube: YouTubeSectionEditor,
} satisfies Record<AuthorableSectionType, (props: SectionEditorProps) => React.ReactNode>;

export function EditSection(props: SectionEditorProps) {
  const type = props.section.sectionType;
  if (!type) throw new Error("Choose a registered section type");
  const Component = sectionEditors[type];
  return <Component {...props} />;
}
