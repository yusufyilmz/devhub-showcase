# 03.10 · Events & Booking

[Figma category](https://www.figma.com/design/KAr3jKpPrQdfRX4tJ2lR1O/mydevstudio?node-id=1158-6766) · [Prior Code Connect audit](../2026-12-09-section-code-connect-audit.md)

## Master inventory

The last column links each local Code Connect template to its Figma master. See the [Section Library plan](README.md) for verification and publication status.

### Event Listings

[Figma family](https://www.figma.com/design/KAr3jKpPrQdfRX4tJ2lR1O/mydevstudio?node-id=1163-5686) · `packages/ui/src/sections/events-and-booking/event-listings/`

| Figma master | Kind | Local Code Connect | Live React snippet |
| --- | --- | --- | --- |
| [MyDevStudio / Sections / Published Events](https://www.figma.com/design/KAr3jKpPrQdfRX4tJ2lR1O/mydevstudio?node-id=1021-4199) | Variant set | [PublishedEvents.figma.ts](../../../packages/ui/src/sections/events-and-booking/event-listings/PublishedEvents.figma.ts) | Verified (2 snippets) |

### Event Schedule

[Figma family](https://www.figma.com/design/KAr3jKpPrQdfRX4tJ2lR1O/mydevstudio?node-id=1163-5722) · `packages/ui/src/sections/events-and-booking/event-schedule/`

| Figma master | Kind | Local Code Connect | Live React snippet |
| --- | --- | --- | --- |
| [MyDevStudio / Sections / Schedule](https://www.figma.com/design/KAr3jKpPrQdfRX4tJ2lR1O/mydevstudio?node-id=1018-6127) | Variant set | [Schedule.figma.ts](../../../packages/ui/src/sections/events-and-booking/event-schedule/Schedule.figma.ts) | Verified (4 snippets) |
| [MyDevStudio / Sections / Schedule / Weekly sessions](https://www.figma.com/design/KAr3jKpPrQdfRX4tJ2lR1O/mydevstudio?node-id=1022-9753) | Variant set | [WeeklySessions.figma.ts](../../../packages/ui/src/sections/events-and-booking/event-schedule/WeeklySessions.figma.ts) | Verified (2 snippets) |

### Booking Link

[Figma family](https://www.figma.com/design/KAr3jKpPrQdfRX4tJ2lR1O/mydevstudio?node-id=1163-3505) · `packages/ui/src/sections/events-and-booking/booking-link/`

| Figma master | Kind | Local Code Connect | Live React snippet |
| --- | --- | --- | --- |
| [MyDevStudio / Sections / Calendar Link](https://www.figma.com/design/KAr3jKpPrQdfRX4tJ2lR1O/mydevstudio?node-id=435-7713) | Variant set | [CalendarLinkSection.figma.ts](../../../packages/ui/src/sections/events-and-booking/booking-link/CalendarLinkSection.figma.ts) | Verified (3 snippets) |
| [MyDevStudio / Sections / Booking Link / Availability and booking](https://www.figma.com/design/KAr3jKpPrQdfRX4tJ2lR1O/mydevstudio?node-id=2346-870) | Variant set | [AvailabilityAndBooking.figma.ts](../../../packages/ui/src/sections/events-and-booking/booking-link/AvailabilityAndBooking.figma.ts) | Verified (2 snippets) |

### Event Detail

[Figma family](https://www.figma.com/design/KAr3jKpPrQdfRX4tJ2lR1O/mydevstudio?node-id=2346-1095) · `packages/ui/src/sections/events-and-booking/event-detail/`

| Figma master | Kind | Local Code Connect | Live React snippet |
| --- | --- | --- | --- |
| [MyDevStudio / Sections / Event Detail](https://www.figma.com/design/KAr3jKpPrQdfRX4tJ2lR1O/mydevstudio?node-id=2346-1101) | Variant set | [EventDetailSection.figma.ts](../../../packages/ui/src/sections/events-and-booking/event-detail/EventDetailSection.figma.ts) | Verified (2 snippets) |

## Execution checklist

- [ ] **C10.1** Implement the listed Figma masters in the family directories listed above. Compose the existing UI controls, preserve authored component names, content slots and interaction states, and keep public imports compatible.
- [ ] **C10.2** Add or update stories for the layouts, viewports and authored states. Compare the rendered React stories with the corresponding Figma variants and record the passing combinations.
- [x] **C10.3** Add each local Code Connect template against its Figma master. Both strict parsers and the source path and import checks passed.
- [ ] **C10.4** Validate the mappings with Figma and separately confirm the published snippets in Dev Mode. Record which master and variants were checked.
