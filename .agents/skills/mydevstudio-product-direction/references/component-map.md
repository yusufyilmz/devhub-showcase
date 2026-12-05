# Component map

Check here before writing markup. Confirm the export with `pnpm --silent lookup symbol <Name> --package @shared/ui` and the props in the source before use. Import as `@shared/ui/<folder>`.

## Cards (`cards/`)

One `Card` covers most needs through props; do not hand-build boxes.

| Need | Card props |
| --- | --- |
| Feature card with a focal visual and expandable details | `backdrop="accent"` + `reveal={{ heading, brief, title }}`, children are the details |
| Plain content panel in the portfolio look | `layout="plain" surface="portfolio"` |
| Linked tile / list item | `asChild` around an `li` or link |
| Media card with overlay, split or stacked layout | `contentOptions={{ layout, variant, overlay, backgroundImage, author, metadata }}` |
| Project card with images, avatars and links | `project={{ title, images, projectHref, caseStudyHref }}` |
| Image swap on hover | `hoverOverlay={{ image, hoverImage, title }}` |
| Tool/feature listing | `tools={{ title, description }}` |
| Surface style | `variant`: default, elevated, glass, gradient, subtle; `appearance`: default, header, muted, none, subtle |
| Effects (use sparingly) | `interaction="lift"`, `spotlight`, `pattern="dots" or "grid"`, `accent` stripe, `withGlow`, `withTilt`, `fadeIn` |
| Popover preview | `hoverCard={{ trigger, content }}` |

`CardGroup` lays out related cards; `HoverCard` is the standalone popover.

## Sections (`sections/`)

About 60 section folders. Authorable types (`authorableSectionTypes`, currently 48) are what owners add in the editor; each has layouts from `getSectionRenderers(type)` (for example list, cards, gallery, masonry, carousel, accordion, tabs, timeline, steps, text).

- Render a section with real fixtures: `LiveSectionPreview` (`live-section-preview/`), pick from many with `LibraryPicker`, browse all with `SectionGallery` / `SectionCatalogPreview`.
- Shared section building blocks (`section/`): `Section`, `SectionHeader`, `SectionGrid`, `SectionCarousel`, `SectionAccordion`, `SectionTabs`, `SectionItemCard`. `SectionPresentation` applies the chosen layout.
- Block families with a `landing` variant for marketing pages: `HeroBlock` (hero-section), `FAQBlock` (faq-section), `CTABlock` (cta-section), features, pricing, plans, stats, testimonials.
- Marketing homepage blocks: `home-section/` (`HomeHeader`, `HomeHeroSection`, `HomeFeaturesSection`, `PortfolioPreview`, `HomeLibrarySection`, `HomeFAQSection`, `HomeCTASection`, `HomeFooter`).
- PageForge published pages: `pageforge/` (`PageForgePageComposition`, `PageForgeTheme`, menu and collection content, layout picker, section editor). Starter fixtures live in `@shared/lib/services/pageforge-templates` (`pageForgePilotStarters`).
- Studio editors: `editors/`, `studio/`.

## Other folders

| Folder | Main pieces |
| --- | --- |
| `buttons/` | `StudioButton` (links and actions; variants default, outline, ghost, link, unstyled, primary, subtle), `Button`, `IconButton`, `Toggle`, `ToggleGroup`, `SegmentedControl`, `Switch` |
| `forms/` | `Input`, `Textarea`, `TextField`, `SelectField`, `Select`, `NativeSelect`, `Checkbox`, `RadioGroup`, `Slider`, `Calendar`, `Field`, `Form`, `Label`, `ContactForm`, `LoginForm`, `SiteLoginScreen` |
| `layout/` | `PageShell`, `Background` (effect `aurora`), `Hero`, `MasonryGrid`, `Flex*`, `Tabs`, `Accordion`, `Collapsible`, `AspectRatio`, `Paper`, `Resizable`, `ScrollableContainer`, `Divider` |
| `navigation/` | `Header`, `SiteHeader`, `Navbar`, `Footer`, `Brand`, `AppSidebar`, `Sidebar`, `TeamSwitcher` (site switcher), `ProfileMenu`, `Breadcrumb`, `PageHeader`, `Pagination`, `SectionNavigator`, `LanguageSwitch`, `SkipLink` |
| `overlays/` | `Dialog`, `Sheet`, `Drawer`, `Popover`, `Tooltip`, `DropdownMenu`, `ContextMenu`, `Command`, `Menubar`, `NavigationMenu`, `GalleryLightbox` |
| `feedback/` | `Alert`, `AlertDialog`, `Badge`, `Tag`, `Banner`, `EmptyState`, `ErrorBoundary`, `NotFound`, `Progress`, `Skeleton`, `Spinner`, `StatusIndicator`, toasts (`Sonner`, `Toast`, `Notification`) |
| `display/` | `Avatar`, `AvatarGroup`, `Carousel`, `Chart`, `Code`, `InlineCode`, `DataTable`, `Table`, `Timeline`, `Typography`, `List`, `Kbd`, `LogoCloud`, `Map`, `Media`, `IframePreview`, `FolderStack` |
| `theme/`, `customizers/` | `ThemeProvider`, `ThemeToggle`, `AppearanceOptions`; `ThemeCustomizer`, `ComponentCustomizer` (see [theming](theming.md)) |

## Choosing

1. Is there a whole composition already (homepage block, section renderer, Studio view)? Extend it.
2. Otherwise compose from the folders above, keeping layout in token-backed Tailwind utilities.
3. Only if nothing fits, add a new component in the matching folder with stories and tests, and regenerate catalogs (`pnpm generate:catalogs`).
