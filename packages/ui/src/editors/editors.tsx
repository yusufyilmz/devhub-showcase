"use client";

import type { AuthorableSectionType } from "@shared/config";

import { AboutHeroSectionEditor } from "../sections/about-hero-section/AboutHeroSectionEditor";
import { AboutSectionEditor } from "../sections/about-section/AboutSectionEditor";
import { AccordionSectionEditor } from "../sections/accordion-section/AccordionSectionEditor";
import { AwardsSectionEditor } from "../sections/awards-section/AwardsSectionEditor";
import { BlogPageSectionEditor } from "../sections/blog-page-section/BlogPageSectionEditor";
import { CalendarLinkSectionEditor } from "../sections/calendar-link-section/CalendarLinkSectionEditor";
import { CareersSectionEditor } from "../sections/careers-section/CareersSectionEditor";
import { ClientsSectionEditor } from "../sections/clients-section/ClientsSectionEditor";
import { ContactFormSectionEditor } from "../sections/contact-form-section/ContactFormSectionEditor";
import { ContactInfoSectionEditor } from "../sections/contact-info-section/ContactInfoSectionEditor";
import { CTASectionEditor } from "../sections/cta-section/CTASectionEditor";
import { CustomSectionEditor } from "../sections/custom-section/CustomSectionEditor";
import { DashboardSectionEditor } from "../sections/dashboard-section/DashboardSectionEditor";
import { FAQSectionEditor } from "../sections/faq-section/FAQSectionEditor";
import { FeaturesSectionEditor } from "../sections/features-section/FeaturesSectionEditor";
import { GalleryGridSectionEditor } from "../sections/gallery-grid-section/GalleryGridSectionEditor";
import { HeadingSectionEditor } from "../sections/heading-section/HeadingSectionEditor";
import { HeroSectionEditor } from "../sections/hero-section/HeroSectionEditor";
import { HowToSectionEditor } from "../sections/how-to-section/HowToSectionEditor";
import { InstagramSectionEditor } from "../sections/instagram-section/InstagramSectionEditor";
import { LegalTextSectionEditor } from "../sections/legal-text-section/LegalTextSectionEditor";
import { MapSectionEditor } from "../sections/map-section/MapSectionEditor";
import { MenuSectionEditor } from "../sections/menu-section/MenuSectionEditor";
import { NewsletterSectionEditor } from "../sections/newsletter-section/NewsletterSectionEditor";
import { PinterestSectionEditor } from "../sections/pinterest-section/PinterestSectionEditor";
import { PlansSectionEditor } from "../sections/plans-section/PlansSectionEditor";
import { PostsGridSectionEditor } from "../sections/posts-grid-section/PostsGridSectionEditor";
import { PricingSectionEditor } from "../sections/pricing-section/PricingSectionEditor";
import { ProfileSectionEditor } from "../sections/profile-section/ProfileSectionEditor";
import { ProjectsSectionEditor } from "../sections/projects-section/ProjectsSectionEditor";
import { PropertySectionEditor } from "../sections/property-section/PropertySectionEditor";
import { QuickstartSectionEditor } from "../sections/quickstart-section/QuickstartSectionEditor";
import { ServicesSectionEditor } from "../sections/services-section/ServicesSectionEditor";
import { ShopItemsSectionEditor } from "../sections/shop-items-section/ShopItemsSectionEditor";
import { ShowcaseSectionEditor } from "../sections/showcase-section/ShowcaseSectionEditor";
import { SocialLinksSectionEditor } from "../sections/social-links-section/SocialLinksSectionEditor";
import { StatsSectionEditor } from "../sections/stats-section/StatsSectionEditor";
import { StudiesSectionEditor } from "../sections/studies-section/StudiesSectionEditor";
import { TableOfContentsSectionEditor } from "../sections/table-of-contents-section/TableOfContentsSectionEditor";
import { TabsSectionEditor } from "../sections/tabs-section/TabsSectionEditor";
import { TeamSectionEditor } from "../sections/team-section/TeamSectionEditor";
import { TechnicalSkillsSectionEditor } from "../sections/technical-skills-section/TechnicalSkillsSectionEditor";
import { TestimonialsSectionEditor } from "../sections/testimonials-section/TestimonialsSectionEditor";
import { TextSectionEditor } from "../sections/text-section/TextSectionEditor";
import { TimelineSectionEditor } from "../sections/timeline-section/TimelineSectionEditor";
import type { SectionEditorProps } from "../sections/types";
import { VideoSectionEditor } from "../sections/video-section/VideoSectionEditor";
import { WorkExperienceSectionEditor } from "../sections/work-experience-section/WorkExperienceSectionEditor";
import { YouTubeSectionEditor } from "../sections/youtube-section/YouTubeSectionEditor";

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
