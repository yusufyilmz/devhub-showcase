import type { AuthorableSectionType } from "@internal/types";
export const sectionDescriptions = {
  about: {
    category: "Story",
    description: "Introduce yourself, your values and the work you love.",
    name: "About",
  },
  "about-hero": {
    category: "Story",
    description: "Open with a personal headline and a strong first impression.",
    name: "About Hero",
  },
  accordion: {
    category: "Story",
    description: "Keep detailed information tidy in expandable rows.",
    name: "Accordion",
  },
  awards: {
    category: "Story",
    description: "Celebrate recognitions, certifications and achievements.",
    name: "Awards",
  },
  "blog-page": {
    category: "Story",
    description: "Share longer articles, insights and writing.",
    name: "Blog Page",
  },
  "calendar-link": {
    category: "Connect",
    description: "Help visitors book time with you in one click.",
    name: "Calendar Link",
  },
  careers: {
    category: "Work",
    description: "Present current roles and opportunities to join you.",
    name: "Careers",
  },
  clients: {
    category: "Media",
    description: "Show the organizations and people you work with.",
    name: "Clients",
  },
  "contact-form": {
    category: "Connect",
    description: "Give visitors a simple way to get in touch.",
    name: "Contact Form",
  },
  "contact-info": {
    category: "Connect",
    description: "Place your email and contact details in one spot.",
    name: "Contact Info",
  },
  cta: {
    category: "Work",
    description: "Feature a primary action and any supporting links in a focused panel.",
    name: "CTA",
  },
  custom: {
    category: "Story",
    description: "Create a flexible section in the layout you prefer.",
    name: "Custom",
  },
  dashboard: {
    category: "Work",
    description: "Present key metrics and supporting details in a portfolio dashboard.",
    name: "Dashboard",
  },
  faq: {
    category: "Story",
    description: "Pair a section introduction with expandable answers to common questions.",
    name: "FAQ",
  },
  features: {
    category: "Work",
    description: "Highlight services, capabilities or product benefits.",
    name: "Features",
  },
  "gallery-grid": {
    category: "Media",
    description: "Put your best images together in a visual grid.",
    name: "Gallery Grid",
  },
  heading: {
    category: "Story",
    description: "Start a new chapter with a clear, bold heading.",
    name: "Heading",
  },
  hero: {
    category: "Story",
    description: "Introduce your portfolio with a headline, optional media and an action.",
    name: "Hero",
  },
  "how-to": {
    category: "Story",
    description: "Walk readers through a process step by step.",
    name: "How To",
  },
  instagram: {
    category: "Media",
    description: "Curate visual posts and link back to your work.",
    name: "Instagram",
  },
  "legal-text": {
    category: "Story",
    description: "Display policies, terms or other detailed copy.",
    name: "Legal Text",
  },
  map: {
    category: "Connect",
    description: "Help visitors find a place with a location block.",
    name: "Map",
  },
  menu: {
    category: "Story",
    description: "Organize offerings into easy-to-scan categories.",
    name: "Menu",
  },
  newsletter: {
    category: "Connect",
    description: "Invite visitors to subscribe for updates.",
    name: "Newsletter",
  },
  pinterest: {
    category: "Media",
    description: "Collect inspiration and visual work in a gallery.",
    name: "Pinterest",
  },
  plans: {
    category: "Work",
    description: "Compare packages and help visitors choose a plan.",
    name: "Plans",
  },
  "posts-grid": {
    category: "Story",
    description: "Browse articles and updates as compact cards.",
    name: "Posts Grid",
  },
  pricing: {
    category: "Work",
    description: "Make pricing and package details easy to compare.",
    name: "Pricing",
  },
  profile: {
    category: "Story",
    description: "Show a quick bio, portrait and key details.",
    name: "Profile",
  },
  projects: {
    category: "Work",
    description: "Feature your portfolio projects and outcomes.",
    name: "Projects",
  },
  property: {
    category: "Work",
    description: "Present a space or property with standout details.",
    name: "Property",
  },
  quickstart: {
    category: "Story",
    description: "Explain the first steps to getting started.",
    name: "Quickstart",
  },
  services: {
    category: "Work",
    description: "Introduce your services in a scannable card grid.",
    name: "Services",
  },
  "shop-items": {
    category: "Work",
    description: "Show products or downloadable items at a glance.",
    name: "Shop Items",
  },
  showcase: {
    category: "Media",
    description: "Create an image-first highlight of recent work.",
    name: "Showcase",
  },
  "social-links": {
    category: "Connect",
    description: "Collect your social channels in one place.",
    name: "Social Links",
  },
  stats: {
    category: "Work",
    description: "Turn your results and milestones into key numbers.",
    name: "Stats",
  },
  studies: {
    category: "Story",
    description: "Show learning milestones and qualifications over time.",
    name: "Studies",
  },
  "table-of-contents": {
    category: "Connect",
    description: "Let visitors jump to the sections they need.",
    name: "Table Of Contents",
  },
  tabs: {
    category: "Story",
    description: "Group related content into switchable panels.",
    name: "Tabs",
  },
  team: {
    category: "Story",
    description: "Introduce the people behind your work.",
    name: "Team",
  },
  "technical-skills": {
    category: "Story",
    description: "Display tools, technologies and strengths.",
    name: "Technical Skills",
  },
  testimonials: {
    category: "Story",
    description: "Build trust through words from collaborators.",
    name: "Testimonials",
  },
  text: {
    category: "Story",
    description: "Share a simple, readable piece of written content.",
    name: "Text",
  },
  timeline: {
    category: "Story",
    description: "Tell a story through dates and key milestones.",
    name: "Timeline",
  },
  video: {
    category: "Media",
    description: "Feature a video with a clear preview and play action.",
    name: "Video",
  },
  "work-experience": {
    category: "Story",
    description: "Highlight positions, responsibilities and impact.",
    name: "Work Experience",
  },
  youtube: {
    category: "Media",
    description: "Showcase a YouTube video without cluttering the page.",
    name: "YouTube",
  },
} satisfies Record<AuthorableSectionType, { name: string; category: string; description: string }>;
