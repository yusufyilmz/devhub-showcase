import type { Meta, StoryObj } from "@storybook/react-vite";

import { LiveSectionPreview } from "./LiveSectionPreview";

const meta = {
  component: LiveSectionPreview,
  parameters: { layout: "padded" },
  title: "PageForge/Portfolio/Section Catalog/Live Section Preview",
} satisfies Meta<typeof LiveSectionPreview>;

export default meta;
type Story = StoryObj<typeof meta>;

export const About: Story = { args: { exampleId: "about" }, name: "About" };

export const AboutHero: Story = { args: { exampleId: "about-hero" }, name: "About Hero" };

export const AboutMe: Story = { args: { exampleId: "about-me" }, name: "About Me" };

export const Accordion: Story = { args: { exampleId: "accordion" }, name: "Accordion" };

export const Awards: Story = { args: { exampleId: "awards" }, name: "Awards" };

export const BlogPage: Story = { args: { exampleId: "blog-page" }, name: "Blog Page" };

export const CalendarLink: Story = { args: { exampleId: "calendar-link" }, name: "Calendar Link" };

export const Careers: Story = { args: { exampleId: "careers" }, name: "Careers" };

export const Clients: Story = { args: { exampleId: "clients" }, name: "Clients" };

export const ContactForm: Story = { args: { exampleId: "contact-form" }, name: "Contact Form" };

export const ContactInfo: Story = { args: { exampleId: "contact-info" }, name: "Contact Info" };

export const Cta: Story = { args: { exampleId: "cta" }, name: "CTA" };

export const Custom: Story = { args: { exampleId: "custom" }, name: "Custom" };

export const Cv: Story = { args: { exampleId: "cv" }, name: "CV" };

export const Dashboard: Story = { args: { exampleId: "dashboard" }, name: "Dashboard" };

export const Education: Story = { args: { exampleId: "education" }, name: "Education" };

export const Experience: Story = { args: { exampleId: "experience" }, name: "Experience" };

export const Faq: Story = { args: { exampleId: "faq" }, name: "FAQ" };

export const Features: Story = { args: { exampleId: "features" }, name: "Features" };

export const GalleryGrid: Story = { args: { exampleId: "gallery-grid" }, name: "Gallery Grid" };

export const Heading: Story = { args: { exampleId: "heading" }, name: "Heading" };

export const Hero: Story = { args: { exampleId: "hero" }, name: "Hero" };

export const HowTo: Story = { args: { exampleId: "how-to" }, name: "How To" };

export const Instagram: Story = { args: { exampleId: "instagram" }, name: "Instagram" };

export const Languages: Story = { args: { exampleId: "languages" }, name: "Languages" };

export const LegalText: Story = { args: { exampleId: "legal-text" }, name: "Legal Text" };

export const LocationMap: Story = { args: { exampleId: "map" }, name: "Map" };

export const Menu: Story = { args: { exampleId: "menu" }, name: "Menu" };

export const Newsletter: Story = { args: { exampleId: "newsletter" }, name: "Newsletter" };

export const Pinterest: Story = { args: { exampleId: "pinterest" }, name: "Pinterest" };

export const Plans: Story = { args: { exampleId: "plans" }, name: "Plans" };

export const PortfolioProjects: Story = {
  args: { exampleId: "portfolio-projects" },
  name: "Portfolio Projects",
};

export const PostsGrid: Story = { args: { exampleId: "posts-grid" }, name: "Posts Grid" };

export const Pricing: Story = { args: { exampleId: "pricing" }, name: "Pricing" };

export const Profile: Story = { args: { exampleId: "profile" }, name: "Profile" };

export const Projects: Story = { args: { exampleId: "projects" }, name: "Projects" };

export const Property: Story = { args: { exampleId: "property" }, name: "Property" };

export const Quickstart: Story = { args: { exampleId: "quickstart" }, name: "Quickstart" };

export const Referrals: Story = { args: { exampleId: "referrals" }, name: "Referrals" };

export const Services: Story = { args: { exampleId: "services" }, name: "Services" };

export const ShopItems: Story = { args: { exampleId: "shop-items" }, name: "Shop Items" };

export const Showcase: Story = { args: { exampleId: "showcase" }, name: "Showcase" };

export const Skills: Story = { args: { exampleId: "skills" }, name: "Skills" };

export const SocialLinks: Story = { args: { exampleId: "social-links" }, name: "Social Links" };

export const Stats: Story = { args: { exampleId: "stats" }, name: "Stats" };

export const Studies: Story = { args: { exampleId: "studies" }, name: "Studies" };

export const Summary: Story = { args: { exampleId: "summary" }, name: "Summary" };

export const TableOfContents: Story = {
  args: { exampleId: "table-of-contents" },
  name: "Table Of Contents",
};

export const Tabs: Story = { args: { exampleId: "tabs" }, name: "Tabs" };

export const Team: Story = { args: { exampleId: "team" }, name: "Team" };

export const TechnicalSkills: Story = {
  args: { exampleId: "technical-skills" },
  name: "Technical Skills",
};

export const Testimonials: Story = { args: { exampleId: "testimonials" }, name: "Testimonials" };

export const Text: Story = { args: { exampleId: "text" }, name: "Text" };

export const Timeline: Story = { args: { exampleId: "timeline" }, name: "Timeline" };

export const Video: Story = { args: { exampleId: "video" }, name: "Video" };

export const WorkExperience: Story = {
  args: { exampleId: "work-experience" },
  name: "Work Experience",
};

export const Youtube: Story = { args: { exampleId: "youtube" }, name: "YouTube" };

export const AboutEditorial: Story = {
  args: { exampleId: "about", exampleLayout: "about-editorial" },
  name: "About · Editorial profile",
};

export const AboutFieldNotes: Story = {
  args: { exampleId: "about", exampleLayout: "about-field-notes" },
  name: "About · Field notes",
};

export const AboutHeroSplit: Story = {
  args: { exampleId: "about-hero", exampleLayout: "about-hero-split" },
  name: "About Hero · Introduction and artwork",
};

export const AwardsCertifications: Story = {
  args: { exampleId: "awards", exampleLayout: "awards-certifications" },
  name: "Awards · Certifications and licenses",
};

export const BlogFeatured: Story = {
  args: { exampleId: "blog-page", exampleLayout: "blog-featured" },
  name: "Blog Page · Featured story",
};

export const CareersOpenings: Story = {
  args: { exampleId: "careers", exampleLayout: "careers-openings" },
  name: "Careers · Open roles",
};

export const ContactSplit: Story = {
  args: { exampleId: "contact-form", exampleLayout: "contact-split" },
  name: "Contact Form · Contact details and form",
};

export const ContactLocationHours: Story = {
  args: { exampleId: "contact-info", exampleLayout: "contact-location-hours" },
  name: "Contact Info · Location and opening hours",
};

export const ContactVisitBooking: Story = {
  args: { exampleId: "contact-info", exampleLayout: "contact-visit-booking" },
  name: "Contact Info · Visit and booking",
};

export const ContactVisitDetails: Story = {
  args: { exampleId: "contact-info", exampleLayout: "contact-visit-details" },
  name: "Contact Info · Visit details",
};

export const CustomNotebook: Story = {
  args: { exampleId: "custom", exampleLayout: "custom-notebook" },
  name: "Custom · Notebook",
};

export const CustomSpecimenBoard: Story = {
  args: { exampleId: "custom", exampleLayout: "custom-specimen-board" },
  name: "Custom · Specimen board",
};

export const FaqStacked: Story = {
  args: { exampleId: "faq", exampleLayout: "faq-stacked" },
  name: "Faq · Centered questions",
};

export const FaqReversed: Story = {
  args: { exampleId: "faq", exampleLayout: "faq-reversed" },
  name: "Faq · Questions on the left",
};

export const FeaturesBento: Story = {
  args: { exampleId: "features", exampleLayout: "features-bento" },
  name: "Features · Bento grid",
};

export const FeaturesWalkthrough: Story = {
  args: { exampleId: "features", exampleLayout: "features-walkthrough" },
  name: "Features · Walkthrough",
};

export const HeroCentered: Story = {
  args: { exampleId: "hero", exampleLayout: "hero-centered" },
  name: "Hero · Centered introduction",
};

export const HeroCover: Story = {
  args: { exampleId: "hero", exampleLayout: "hero-cover" },
  name: "Hero · Full-width image",
};

export const HeroCinematic: Story = {
  args: { exampleId: "hero", exampleLayout: "hero-cinematic" },
  name: "Hero · Cinematic background",
};

export const HowToScrollOrbit: Story = {
  args: { exampleId: "how-to", exampleLayout: "how-to-scroll-orbit" },
  name: "How To · Scroll orbit",
};

export const PlansComparison: Story = {
  args: { exampleId: "plans", exampleLayout: "pricing-comparison" },
  name: "Plans · Plan comparison",
};

export const PricingComparison: Story = {
  args: { exampleId: "pricing", exampleLayout: "pricing-comparison" },
  name: "Pricing · Plan comparison",
};

export const ServicesEditorial: Story = {
  args: { exampleId: "services", exampleLayout: "services-editorial" },
  name: "Services · Editorial list",
};

export const ServicesPackages: Story = {
  args: { exampleId: "services", exampleLayout: "services-packages" },
  name: "Services · Packages",
};

export const ServicesIndex: Story = {
  args: { exampleId: "services", exampleLayout: "services-index" },
  name: "Services · Service index",
};

export const StatsMetricIndex: Story = {
  args: { exampleId: "stats", exampleLayout: "stats-metric-index" },
  name: "Stats · Metric index",
};

export const StatsSummaryBand: Story = {
  args: { exampleId: "stats", exampleLayout: "stats-summary-band" },
  name: "Stats · Summary band",
};

export const TestimonialsQuotePair: Story = {
  args: { exampleId: "testimonials", exampleLayout: "testimonials-quote-pair" },
  name: "Testimonials · Quote pair",
};

export const TestimonialsProjectSpotlight: Story = {
  args: { exampleId: "testimonials", exampleLayout: "testimonials-project-spotlight" },
  name: "Testimonials · Project spotlight",
};

export const TextPullQuote: Story = {
  args: { exampleId: "text", exampleLayout: "text-pull-quote" },
  name: "Text · Pull quote essay",
};
