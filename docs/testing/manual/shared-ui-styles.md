# Shared UI styles

**Scope/status** — Shared borders, controls, and editor spacing in the Storybook build. The stories use fictional data.

**Prerequisites** — Run Storybook from the branch under review on port 6006. Use Sand with base corners and comfortable spacing.

| Step | Story | Route path | Action | Expected result | Actual result |
| --- | --- | --- | --- | --- | --- |
| 1 | [Card Spotlight](http://127.0.0.1:6006/?path=/story/ui-cards-card-spotlight--default&globals=brand:sand) | `/?path=/story/ui-cards-card-spotlight--default` | Move the pointer over the card. | A subtle one-pixel border frames the card and the glow follows the pointer. | Story rendered in light, dark, and at 390px. |
| 2 | [Collection Editor](http://127.0.0.1:6006/?path=/story/ui-editors-collection-editor--default&globals=brand:sand) | `/?path=/story/ui-editors-collection-editor--default` | Click **Move Introduction down**. | **Selected work** moves to the first row. Headers, actions, and fields have space around them. | Reorder and layout verified in Chromium. |
| 3 | [Select](http://127.0.0.1:6006/?path=/story/ui-forms-select--default&globals=brand:sand;mode:dark) | `/?path=/story/ui-forms-select--default` | Tab to **Select a fruit**, press Space, then Down and Enter. | The menu uses the Sand dark palette. Banana is selected and focus returns to the trigger. | Keyboard selection and focus return verified in Chromium. |
| 4 | [Theme Customizer](http://127.0.0.1:6006/?path=/story/ui-customizers-themecustomizer--demo&globals=brand:sand;mode:dark) | `/?path=/story/ui-customizers-themecustomizer--demo` | Open the story with Sand dark selected. | The preview stays in Sand dark when the color mode has no saved preference. | Covered by the Theme Customizer regression test. |

## Button

| Story | Route path | Action | Expected result | Actual result |
| --- | --- | --- | --- | --- |
| [Outline Button](http://127.0.0.1:6006/?path=/story/ui-buttons-button--outline&globals=brand:sand;mode:dark) | `/?path=/story/ui-buttons-button--outline` | Hover over the button, then use Tab to focus it. | The button has a one-pixel border, a muted hover fill, and one visible keyboard focus outline. | Verified the one-pixel border and two-pixel keyboard focus outline in Chromium at 480px. |
| [Loading Button](http://127.0.0.1:6006/?path=/story/ui-buttons-button--loading&globals=brand:sand) | `/?path=/story/ui-buttons-button--loading` | Use Tab and try to activate the disabled button. | The muted button is skipped in the keyboard tab order. | Verified the disabled button was skipped in Chromium. |

## Icon Button

| Story | Route path | Action | Expected result | Actual result |
| --- | --- | --- | --- | --- |
| [Icon Button](http://127.0.0.1:6006/?path=/story/ui-buttons-icon-button--default&globals=brand:sand;mode:dark) | `/?path=/story/ui-buttons-icon-button--default` | Press Tab twice. | Focus skips the disabled middle icon button and outlines the last button. | Verified in Chromium. |

## Segmented Control

| Story | Route path | Action | Expected result | Actual result |
| --- | --- | --- | --- | --- |
| [Segmented Control](http://127.0.0.1:6006/?path=/story/ui-buttons-segmented-control--default&globals=brand:sand) | `/?path=/story/ui-buttons-segmented-control--default` | Tab to **CV** and press Space. | **CV** is pressed and has a distinct fill. Focus stays on **CV**. | Keyboard selection and focus verified in Sand light and dark, including the Narrow story. |

## Toggle controls

| Story | Action | Expected result | Actual result |
| --- | --- | --- | --- |
| [Toggle](http://127.0.0.1:6006/?path=/story/ui-buttons-toggle--with-text&globals=brand:sand) | Press Space on **Italic**. | The toggle becomes pressed and keeps its keyboard focus outline. | Verified in Sand light and dark. |
| [Toggle Button](http://127.0.0.1:6006/?path=/story/ui-buttons-toggle-button--narrow&globals=brand:sand) | Press Space on **CV**. | **CV** becomes pressed and **Portfolio** is released. | Verified in the Narrow story in Sand light and dark. |
| [Toggle Group](http://127.0.0.1:6006/?path=/story/ui-buttons-toggle-group--narrow&globals=brand:sand) | From **Align left**, press Right then Space. | Focus moves to **Align center** and Space selects it. | Verified in Sand light and dark, including at 480px. |
| [Switch](http://127.0.0.1:6006/?path=/story/ui-buttons-switch--with-label&globals=brand:sand) | Press Space on **Airplane mode**. | The switch becomes checked and keeps its keyboard focus outline. | Verified in Sand light and dark. The Disabled story exposes a disabled switch. |

Visual references are the [Once UI Toggle Button](https://docs.once-ui.com/once-ui/components/toggleButton) and [Once UI Switch](https://docs.once-ui.com/form-controls/switch).

## Action and navigation buttons

| Story | Route path | Action | Expected result | Actual result |
| --- | --- | --- | --- | --- |
| [Action Button Outline](http://127.0.0.1:6006/?path=/story/ui-buttons-action-button--outlined&globals=brand:sand;mode:dark) | `/?path=/story/ui-buttons-action-button--outlined` | Press Tab to focus **Save changes**. | The button has a one-pixel border and a visible focus outline. | Verified at 480px in Sand dark. The default and ghost stories also showed keyboard focus in Sand light and White light, respectively. |
| [Action Button Loading](http://127.0.0.1:6006/?path=/story/ui-buttons-action-button--loading&globals=brand:sand;mode:dark) | `/?path=/story/ui-buttons-action-button--loading` | Press Tab with the loading story open. | The disabled **Loading...** button is skipped. | Verified at 480px in Sand dark. |
| [Go Back](http://127.0.0.1:6006/?path=/story/ui-buttons-go-back-button--default) | `/?path=/story/ui-buttons-go-back-button--default` | Press Tab to focus **Go Back**. | The shared focus outline appears. | Verified at 480px in Sand dark. |
| [Home](http://127.0.0.1:6006/?path=/story/ui-buttons-home-button--default) | `/?path=/story/ui-buttons-home-button--default` | Press Tab to focus **Go Home**. | The shared focus outline appears. | Verified at 480px in Sand dark. |
| [Add Project](http://127.0.0.1:6006/?path=/story/ui-buttons-add-project-button--default) | `/?path=/story/ui-buttons-add-project-button--default` | Press Tab to focus **Add Project**. | The shared focus outline appears. | Verified at 480px in Sand dark. |
| [Project](http://127.0.0.1:6006/?path=/story/ui-buttons-project-button--default) | `/?path=/story/ui-buttons-project-button--default` | Press Tab to focus **View projects**. | The focus outline appears and the link points to `#projects`. | Verified at 480px in Sand dark. |
| [Download CV](http://127.0.0.1:6006/?path=/story/ui-buttons-download-cv-button--default) | `/?path=/story/ui-buttons-download-cv-button--default` | Press Tab to focus **Download CV**. | The focus outline appears and the link points to `/cv.pdf`. | Verified at 480px in Sand dark. |

The navigation buttons already use the shared Button. The visual reference for the Action Button variants is the [Once UI Button](https://docs.once-ui.com/components/button).

## Card surfaces

| Story | Route path | Action | Expected result | Actual result |
| --- | --- | --- | --- | --- |
| [Card Product Surfaces](http://127.0.0.1:6006/?path=/story/ui-cards-card--product-surfaces&globals=brand:sand) | `/?path=/story/ui-cards-card--product-surfaces` | Tab to **View project**. | The card border responds to focus and the link remains keyboard-accessible. | Verified at 480px in Sand light, Sand dark, and White light. |
| [Card Spotlight](http://127.0.0.1:6006/?path=/story/ui-cards-card-spotlight--default&globals=brand:sand) | `/?path=/story/ui-cards-card-spotlight--default` | Move the pointer over the card. | The glow follows the pointer and the card keeps its one-pixel border. | Glow and pointer position verified in Sand light. Border and layout verified at 480px in Sand light, Sand dark, and White light. |

The shared surface uses a thin neutral border and reserves the tinted surface for interactive cards. [Once UI Card](https://docs.once-ui.com/components/card)

## Appearance, Variant, and Content Card

| Story | Route path | Action | Expected result | Actual result |
| --- | --- | --- | --- | --- |
| [Appearance Card](http://127.0.0.1:6006/?path=/story/ui-cards-appearance-card--accent&globals=brand:sand) | `/?path=/story/ui-cards-appearance-card--accent` | Hover over the card. | The accent stays visible and the enabled card lifts. | Layout verified at 480px in Sand light and dark. Hover lift verified in White light. |
| [Variant Card](http://127.0.0.1:6006/?path=/story/ui-cards-variant-card--elevated) | `/?path=/story/ui-cards-variant-card--elevated` | Compare **Default**, **Elevated**, and **Glass**. | All use a one-pixel border. Elevated adds a small shadow, and Glass retains its translucent fill. | Verified in White light. All three rendered without horizontal overflow at 480px in Sand light and dark. |
| [Content Card](http://127.0.0.1:6006/?path=/story/ui-cards-content-card--interactive&globals=brand:sand) | `/?path=/story/ui-cards-content-card--interactive` | Tab to the card. Compare **Minimal**, **Gradient**, and **Split**. | The interactive card shows a focus outline. Plain variants use theme text, and the image-backed Split uses an overlay. | Verified at 480px in Sand light and dark. |

[Once UI Card](https://docs.once-ui.com/components/card) informed the border, surface, and interaction styling.

## Reveal and overlay cards

| Story | Route path | Action | Expected result | Actual result |
| --- | --- | --- | --- | --- |
| [Reveal Card](http://127.0.0.1:6006/?path=/story/ui-cards-reveal-card--default&globals=brand:sand) | `/?path=/story/ui-cards-reveal-card--default` | Tab to **Show details for Project overview**, then press Escape. | Focus opens the details and shows an outline. Escape closes the details. | Verified at 480px in Sand light and dark. |
| [Text Reveal Card](http://127.0.0.1:6006/?path=/story/ui-cards-text-reveal-card--long-label&globals=brand:sand) | `/?path=/story/ui-cards-text-reveal-card--long-label` | Press Space twice on the long question. | The answer opens and closes. The trigger keeps its outline and the story fits the viewport. | Verified at 480px in Sand light and dark. |
| [Hover Overlay Card](http://127.0.0.1:6006/?path=/story/ui-cards-hover-overlay-card--default) | `/?path=/story/ui-cards-hover-overlay-card--default` | Hover over **Evening landscape**. | The alternate image appears while the caption stays on the dark scrim. | Image swap verified in White light. The one-pixel border and layout were checked at 480px in Sand light and dark. |

[Once UI Card](https://docs.once-ui.com/components/card) and [Once UI HoverCard](https://docs.once-ui.com/components/hoverCard) informed the surface and disclosure styling.

## Expandable Cards and Hover Card

| Step | Story | Route path | Action | Expected result | Actual result |
| --- | --- | --- | --- | --- | --- |
| 1 | [Expandable Cards](http://127.0.0.1:6006/?path=/story/ui-cards-expandable-cards--default&globals=brand:sand) | `/?path=/story/ui-cards-expandable-cards--default` | Tab to the first card, press Enter, then Space. | The focused header shows an outline, the title wraps, and the body opens with a thin divider. Space closes it. | Verified the two-pixel focus outline, one-pixel border and divider, keyboard toggling, and viewport fit in Chrome. |
| 2 | [Expandable Cards with Thumbnail](http://127.0.0.1:6006/?path=/story/ui-cards-expandable-cards--with-thumbnail&globals=brand:sand) | `/?path=/story/ui-cards-expandable-cards--with-thumbnail` | Open the Ridgeline card. | The thumbnail holds its size as the card opens. | Verified the 40px thumbnail, keyboard toggling, and viewport fit in Chrome. |
| 3 | [Hover Card](http://127.0.0.1:6006/?path=/story/ui-cards-hover-card--default&globals=brand:sand) | `/?path=/story/ui-cards-hover-card--default` | Tab to **Mina Chen**, then press Escape. Repeat with **Below Trigger** and hover in **Quick Preview**. | The preview fits the viewport and shows a thin border and soft shadow. Escape or leaving the trigger dismisses it. Reduced motion skips the animation. | Verified focus, Escape, hover, pointer exit, bottom placement, one-pixel border, shadow, and viewport fit in Chrome. |

Chrome checks covered Sand light at 1280px, Sand light and dark at 320px with reduced motion, and White light at 1280px. The Expandable Cards empty story rendered without list items in all four settings. [Once UI Accordion](https://docs.once-ui.com/components/accordion) and [Once UI HoverCard](https://docs.once-ui.com/components/hoverCard)

## Focus Cards and Project Card

| Step | Story | Route path | Action | Expected result | Actual result |
| --- | --- | --- | --- | --- | --- |
| 1 | [Focus Cards](http://127.0.0.1:6006/?path=/story/ui-cards-focus-cards--default&globals=brand:sand) | `/?path=/story/ui-cards-focus-cards--default` | Hover a card, then move into the grid gap. Compare **Single Image** and **With Descriptions**. | Images sit flush with the frame. Hover softly dims sibling cards. Moving away restores them. Touch and reduced motion keep full opacity. | Verified the flush images, one-pixel caption divider, responsive columns, image alt text, hover, touch emulation, and reduced motion in Chrome. |
| 2 | [Project Card with Carousel](http://127.0.0.1:6006/?path=/story/ui-cards-project-card--with-carousel&globals=brand:sand) | `/?path=/story/ui-cards-project-card--with-carousel` | Tab to **Next slide** and press Right Arrow. Click **Previous slide**. Compare **Default** and **With Team**. | The next arrow shows focus and the arrows update their disabled states as the carousel moves. The other stories render their links without a carousel. **With Team** shows both avatars. | Verified keyboard and pointer navigation, disabled states, focus outline, image border, link targets, and team avatars in Chrome. |

All six variants fit at 320px and 1280px in Sand light and dark and at 768px in White light. [Once UI Card](https://docs.once-ui.com/components/card) and [Once UI Carousel](https://docs.once-ui.com/components/carousel)

## Section Cards and Animated Tools Card

| Step | Story | Route path | Action | Expected result | Actual result |
| --- | --- | --- | --- | --- | --- |
| 1 | [Section Cards](http://127.0.0.1:6006/?path=/story/ui-cards-section-cards--default&globals=brand:sand) | `/?path=/story/ui-cards-section-cards--default` | Resize the canvas, then compare **Narrow Canvas** and **Wide Canvas**. | The grid adapts to its container width. All four values and their signed changes remain readable. | Chrome verified one, two, and four columns, the four metric values, the negative badge, and one-pixel borders. |
| 2 | [Animated Tools Card](http://127.0.0.1:6006/?path=/story/ui-cards-animated-tools-card--default&globals=brand:sand) | `/?path=/story/ui-cards-animated-tools-card--default` | Hover over the card, then enable reduced motion and repeat. Compare **Title Only** and **Long Description**. | Five tiles lift in sequence on hover. Reduced motion keeps them still. The longer copy wraps within the frame. | Chrome verified the five tiles, hover movement, reduced motion, one-pixel borders, and both description states. |

All six variants fit at 320px and 1280px in Sand light and dark, at 768px in Sand light, and at 1280px in White light. [Once UI Card](https://docs.once-ui.com/components/card) and [Once UI Badge](https://docs.once-ui.com/components/badge)

## Alert, Banner, and Progress

| Step | Story | Route path | Action | Expected result | Actual result |
| --- | --- | --- | --- | --- | --- |
| 1 | [Alert](http://127.0.0.1:6006/?path=/story/ui-feedback-alert--default&globals=brand:sand) | `/?path=/story/ui-feedback-alert--default` | Compare **Default**, **Destructive**, **Narrow Canvas**, and **Wide Canvas**. | The icon and border reflect the alert tone, and the message wraps inside the frame. | Chrome verified the status and alert roles, tinted icon backgrounds, one-pixel borders, and narrow viewport fit. |
| 2 | [Banner](http://127.0.0.1:6006/?path=/story/ui-feedback-banner--default&globals=brand:sand) | `/?path=/story/ui-feedback-banner--default` | Compare **Default**, **Narrow**, and **Wide**. | The announcement stays centered and uses the shared card surface and border. | Chrome verified the one-pixel border and viewport fit in each story. |
| 3 | [Progress with Custom Maximum](http://127.0.0.1:6006/?path=/story/ui-feedback-progress--custom-maximum&globals=brand:sand) | `/?path=/story/ui-feedback-progress--custom-maximum` | Compare **Custom Maximum** with **Default**, **Half Complete**, **Nearly Complete**, and **Complete**. | The bar shows 25% for 50 of 200. Each variant fills its reported fraction. Reduced motion disables the fill transition. | Chrome verified the displayed proportions, accessible values, and reduced motion. A unit test covers the custom maximum, completion, and indeterminate state. |

All 12 variants fit in Sand light and dark at 320px and 1280px and in White light at 768px. [Once UI Feedback](https://docs.once-ui.com/components/feedback), [Once UI Banner](https://docs.once-ui.com/components/banner), and [Once UI ProgressBar](https://docs.once-ui.com/components/progressBar)

## Tag, Sonner, and Toast

| Step | Story | Route path | Action | Expected result | Actual result |
| --- | --- | --- | --- | --- | --- |
| 1 | [Tag Variants](http://127.0.0.1:6006/?path=/story/ui-feedback-tag--variants&globals=brand:sand) | `/?path=/story/ui-feedback-tag--variants` | Compare all six tones and three sizes. Then open **Narrow**. | Labels stay legible with thin borders and wrap as a group at narrow widths. | Chrome verified all six labels, one-pixel borders, medium text weight, and viewport fit. |
| 2 | [Sonner](http://127.0.0.1:6006/?path=/story/ui-feedback-sonner--default&globals=brand:sand) | `/?path=/story/ui-feedback-sonner--default` | Tab to **Show notification** and press Enter. Repeat in **Narrow** and **Wide**. | **Draft saved** appears in a raised panel that fits the viewport. | Chrome verified keyboard activation, the one-pixel border, shadow, and viewport fit. |
| 3 | [Toast](http://127.0.0.1:6006/?path=/story/ui-feedback-toast--default&globals=brand:sand) | `/?path=/story/ui-feedback-toast--default` | Press **Show toast**, then use Alt+T and Tab twice to focus **Close toast**. Press Enter. Repeat by clicking the close button in **Narrow** and **Wide**. | The toast shows its title and description. The close button shows a focus outline and dismisses the toast. | Chrome verified the description, 28px close button, two-pixel focus outline, and dismissal by keyboard and pointer. |

All ten variants fit in Sand light and dark at 320px and 1280px and in White light at 768px. [Once UI Tag](https://docs.once-ui.com/components/tag) and [Once UI Toast](https://docs.once-ui.com/components/toast)

## Select

| Step | Story | Route path | Action | Expected result | Actual result |
| --- | --- | --- | --- | --- | --- |
| 1 | [Select](http://127.0.0.1:6006/?path=/story/ui-forms-select--default&globals=brand:sand) | `/?path=/story/ui-forms-select--default` | Tab to the trigger and press Space, Arrow Down, then Enter. Repeat in **Narrow Canvas** and **Wide Canvas**. | Banana is highlighted, then selected. The popup closes and focus returns to the trigger. | Chrome verified highlight, selection, focus return, the one-pixel border, and viewport fit. |
| 2 | [Select with Long Option](http://127.0.0.1:6006/?path=/story/ui-forms-select--long-option&globals=brand:sand) | `/?path=/story/ui-forms-select--long-option` | Open the select at 320px. Press Arrow Down, then Escape. | The long option wraps, Arrow Down skips **Unavailable**, and Escape closes the popup without changing the value. | Chrome verified wrapping at 320px, the selected and disabled states, Escape, and focus return. |
| 3 | [Disabled Select](http://127.0.0.1:6006/?path=/story/ui-forms-select--disabled&globals=brand:sand) | `/?path=/story/ui-forms-select--disabled` | Press Tab. Compare with **Invalid**, then open and close the invalid select. | Tab skips the disabled trigger. The invalid trigger remains operable and exposes its invalid state. | Chrome verified the disabled and invalid states and the invalid trigger's focus and popup behavior. |

All six variants fit in Sand light and dark at 320px and 1280px and in White light at 768px. The popup skipped animation with reduced motion. [Once UI Select](https://docs.once-ui.com/form-controls/select)

## Shared spacing presets

| Step | Story | Route path | Action | Expected result | Actual result |
| --- | --- | --- | --- | --- | --- |
| 1 | [Action Button](http://127.0.0.1:6006/?path=/story/ui-buttons-action-button--narrow&globals=brand:cyan;mode:dark;radius:small;spacing:comfortable) | `/?path=/story/ui-buttons-action-button--narrow` | Open the spacing toolbar and compare **Compact**, **Comfortable**, and **Spacious**. | The menu offers three choices. Button padding increases without changing its height. | Chrome measured 8px, 12px, and 16px horizontal padding and a 32px height in all three presets. |
| 2 | [Expandable Cards](http://127.0.0.1:6006/?path=/story/ui-cards-expandable-cards--default&globals=brand:sand;mode:dark;spacing:spacious) | `/?path=/story/ui-cards-expandable-cards--default` | At 320px, open the first card in each preset. | The layout fits and the card expands. | Verified in Sand dark and Cyan dark at 320px and Sand light at 1280px. |
| 3 | [Legacy Relaxed link](http://127.0.0.1:6006/?path=/story/ui-buttons-action-button--narrow&globals=brand:cyan;mode:dark;spacing:relaxed) | `/?path=/story/ui-buttons-action-button--narrow` | Open the link and compare it with **Spacious**. | The legacy link resolves to Spacious. Saved Relaxed, Cozy, Wide, and Extra settings also resolve to Spacious. | Chrome verified the legacy link. Unit tests verified all four saved values before paint and after hydration. |

[Once UI spacing](https://docs.once-ui.com/basics/spacing)

## Sidebar and App Sidebar

| Step | Story | Route path | Action | Expected result | Actual result |
| --- | --- | --- | --- | --- | --- |
| 1 | [Sidebar](http://127.0.0.1:6006/?path=/story/ui-navigation-sidebar--default&globals=brand:sand) | `/?path=/story/ui-navigation-sidebar--default` | On desktop, focus **Portfolio**, then click **Toggle Sidebar** twice. Repeat in **Narrow** and **Wide**. | The selected item has a soft fill and thin border. The toggle collapses and reopens the rail. | Chrome verified the active link, one-pixel border, both rail states, and viewport fit. |
| 2 | [App Sidebar](http://127.0.0.1:6006/?path=/story/ui-navigation-app-sidebar--inset-variant&globals=brand:sand) | `/?path=/story/ui-navigation-app-sidebar--inset-variant` | On desktop, focus **Models** and press Enter, then press Ctrl+B. Compare **Floating Variant** and **Collapsible**. | Models expands, Ctrl+B collapses the rail, and the main pane fills the remaining width. | Chrome verified nested links, keyboard collapse, and the pane width in all three stories. |
| 3 | [App Sidebar on mobile](http://127.0.0.1:6006/?path=/story/ui-navigation-app-sidebar--inset-variant&globals=brand:sand;mode:dark) | `/?path=/story/ui-navigation-app-sidebar--inset-variant` | Set the preview to 390px. Tab to **Toggle Sidebar**, press Enter, and press Escape to close. | The drawer fits the viewport and focus returns to the toggle. | Verified at 320px in Sand light and 390px in Sand dark across all six sidebar stories. |

Desktop checks covered Sand light and dark at 1280px and White light at 1024px. Chrome exercised Compact, Comfortable, and Spacious. [Once UI Card](https://docs.once-ui.com/components/card) and [Once UI Accordion](https://docs.once-ui.com/components/accordion)

## Collection Editor

| Step | Story | Route path | Action | Expected result | Actual result |
| --- | --- | --- | --- | --- | --- |
| 1 | [Collection Editor](http://127.0.0.1:6006/?path=/story/assistant-editors-collection-editor--default&globals=brand:sand) | `/?path=/story/assistant-editors-collection-editor--default` | Move **Introduction** down. Compare **Empty** and **At Capacity**. | The rows reorder, the empty state can add a row, and the capacity limit disables adding. | Verified all three states in Chrome. |
| 2 | [Collapsible Collection Editor](http://127.0.0.1:6006/?path=/story/assistant-editors-collection-editor--collapsible&globals=brand:sand;mode:dark) | `/?path=/story/assistant-editors-collection-editor--collapsible` | Focus **Edit Introduction**, press Enter, then press Space. | The focus outline stays inside the card. Enter opens the fields and Space closes them. | Verified the two-pixel focus outline, one-pixel card border, keyboard toggling, and viewport fit. |

Chrome checks covered Sand light at 320px and 1280px, Sand dark at 320px, and White light at 768px. [Once UI Accordion](https://docs.once-ui.com/components/accordion)

## Options Editor and Source Editor

| Step | Story | Route path | Action | Expected result | Actual result |
| --- | --- | --- | --- | --- | --- |
| 1 | [Options Editor](http://127.0.0.1:6006/?path=/story/assistant-editors-options-editor--default&globals=brand:sand) | `/?path=/story/assistant-editors-options-editor--default` | Edit **Section description** and set **Text alignment** to center. Repeat in **Map Options** and **Newsletter**. | The values update and the panel fits the viewport. | Chrome verified both changes and the one-pixel panel border in all three stories. |
| 2 | [Source Editor with profile content](http://127.0.0.1:6006/?path=/story/assistant-editors-source-editor--profile-about&globals=brand:sand;mode:dark) | `/?path=/story/assistant-editors-source-editor--profile-about` | Focus **All current and future items** and press Space. Compare **Default** and **Without Sources**. | The checkbox shows focus and toggles. The editor is omitted for a section without sources. | Chrome verified the focus outline, keyboard toggle, one-pixel border, and omission. |

All six stories were checked in Sand dark at 320px, Sand light at 1280px, and White light at 390px. [Once UI Card](https://docs.once-ui.com/components/card)

## Content Editor and Sortable List

| Step | Story | Route path | Action | Expected result | Actual result |
| --- | --- | --- | --- | --- | --- |
| 1 | [Content Editor](http://127.0.0.1:6006/?path=/story/assistant-editors-content-editor--default&globals=brand:sand) | `/?path=/story/assistant-editors-content-editor--default` | Change **Section display** in the **Layout** panel and compare **Compact** and **Empty**. | The panel uses the same border and spacing as the other settings panels. | Not run. |
| 2 | [Sortable List](http://127.0.0.1:6006/?path=/story/assistant-editors-sortable-list--default&globals=brand:sand) | `/?path=/story/assistant-editors-sortable-list--default` | Focus a reorder handle and press Arrow Down. Compare **Section Preview**. | Rows use a soft surface, and the handle and reorder controls remain available. | Not run. |

## Slider

| Step | Story | Route path | Action | Expected result | Actual result |
| --- | --- | --- | --- | --- | --- |
| 1 | [Slider range](http://127.0.0.1:6006/?path=/story/ui-forms-slider--range&globals=brand:sand) | `/?path=/story/ui-forms-slider--range` | At 320px, tab to each thumb and adjust it with arrow keys. Compare **Disabled** and **Vertical**. | Each enabled thumb shows an outline on focus and the track fits both orientations. | Arrow keys changed the value and focus measured 2px. Vertical and disabled stories rendered. |

[Once UI Slider](https://docs.once-ui.com/components/slider)

## Input OTP

| Story | Route path | Action | Expected result | Actual result |
| --- | --- | --- | --- | --- |
| [Input OTP](http://127.0.0.1:6006/?path=/story/ui-forms-input-otp--narrow&globals=brand:sand) | `/?path=/story/ui-forms-input-otp--narrow` | Tab into the field at 320px and enter six digits. Then compare **Invalid**. | The active cell shows a focus ring, and an invalid input gives all cells an error border. | Six typed digits reached the input. The invalid story rendered with the invalid state. |

[Once UI OTPInput](https://docs.once-ui.com/form-controls/otpInput)

## Calendar

| Story | Action | Expected result | Actual result |
| --- | --- | --- | --- |
| [Calendar](http://127.0.0.1:6006/?path=/story/ui-forms-calendar--narrow&globals=brand:sand) | At 320px in light and dark modes, navigate to the current month. Use arrow keys to focus a date and Space to select it. | Today uses a subtle border. The selection uses the primary fill, and keyboard focus remains visible on both selected and unselected dates. | Arrow keys moved focus and Space selected a date. |

[Once UI DatePicker](https://docs.once-ui.com/form-controls/datePicker)

## Native Select

| Story | Action | Expected result | Actual result |
| --- | --- | --- | --- |
| [Native Select](http://127.0.0.1:6006/?path=/story/ui-forms-native-select--default&globals=brand:sand) | At 320px in light and dark modes, tab to the field and change its value. Compare **Disabled**, **Invalid**, and **Option Groups**. | Keyboard focus is visible, an invalid field has an error border, and the grouped list has room for multiple rows. | Focus measured 2px and the value changed. Invalid, disabled, and grouped stories rendered. |

[Once UI Select](https://docs.once-ui.com/form-controls/select)

Chrome exercised these four controls in Sand light at 320px and 1280px and Sand dark at 320px. The tested stories fit each viewport.

## Textarea

| Story | Action | Result |
| --- | --- | --- |
| [Textarea](http://127.0.0.1:6006/?path=/story/ui-forms-textarea--default&globals=brand:sand) | Tab into **Default**, enter six lines, then compare **Invalid** and **Disabled**. | Chrome measured a one-pixel border and a two-pixel focus ring. The field grew with the text, the invalid border changed color, and the disabled field was disabled. All stories fit Sand light and dark at 320px and Cyan light at 1280px. |

[Once UI Textarea](https://docs.once-ui.com/form-controls/textarea)

## Input

| Story | Action | Result |
| --- | --- | --- |
| [Input](http://127.0.0.1:6006/?path=/story/ui-forms-input--default&globals=brand:sand) | Switch between the three spacing presets. In **With Button**, tab into the field, enter an email, and tab to Subscribe. Compare **Invalid** and **Disabled**. | Chrome measured 8px, 12px, and 16px side padding, a one-pixel border, and a two-pixel focus ring. The input accepted typing, Tab moved to Subscribe, and the invalid and disabled states rendered. The tested stories fit Sand light and dark at 320px and Cyan light at 1280px. |

[Once UI Input](https://docs.once-ui.com/form-controls/input)

## Labeled fields

| Story | Action | Result |
| --- | --- | --- |
| [Field with Hint](http://127.0.0.1:6006/?path=/story/ui-forms-field--with-hint&globals=brand:sand) | Edit the name and inspect its description. Open **Multiline**. | Chrome verified editing and the hint association. The multiline field rendered. |
| [Select Field](http://127.0.0.1:6006/?path=/story/ui-forms-select-field--default&globals=brand:sand) | Tab to the field and select Paper. Open **With Unavailable Option**. | Chrome measured a two-pixel focus ring, verified the changed value and confirmed that Paper was disabled in the alternate story. |
| [Text Field](http://127.0.0.1:6006/?path=/story/ui-forms-text-field--demo&globals=brand:sand) | Compare **Valid Email** and **Invalid Email** and focus the invalid field. | Chrome verified distinct border colors, the error association, and the one-pixel focused border. |

These stories fit at 320px in Sand light and dark and at 1280px in Sand light. [Once UI Input](https://docs.once-ui.com/form-controls/input) and [Once UI Select](https://docs.once-ui.com/form-controls/select)

## Checkbox and radio controls

| Story | Chrome result |
| --- | --- |
| [Checkbox](http://127.0.0.1:6006/?path=/story/ui-forms-checkbox--with-label&globals=brand:sand) | Tab showed a two-pixel focus ring, Space checked the control, and **Indeterminate** showed a minus. **Disabled** was disabled. |
| [Radio Button](http://127.0.0.1:6006/?path=/story/ui-forms-radio-button--narrow&globals=brand:sand) | Tab showed a two-pixel outline, Arrow Down selected Public, and Unlisted was disabled. |
| [Radio Group](http://127.0.0.1:6006/?path=/story/ui-forms-radio-group--narrow&globals=brand:sand) | Tab focused Classic, the arrow keys selected Editorial and Classic, and Archived was disabled. |

All tested stories fit at 320px in Sand light and dark and at 1280px in Cyan light. [Once UI RadioButton](https://docs.once-ui.com/form-controls/radioButton) and [InteractiveDetails](https://docs.once-ui.com/form-controls/interactiveDetails)

## Progress states

Chrome checked [Custom Maximum](http://127.0.0.1:6006/?path=/story/ui-feedback-progress--custom-maximum), **Complete**, and **Indeterminate**. A value of 50 out of 200 filled a quarter of the track, complete filled the entire track, and indeterminate showed a static pattern without exposing a numeric value. All three fit at 320px in Sand light and dark and at 1280px in Cyan light. Reduced motion disabled the fill transition. [Once UI ProgressBar](https://docs.once-ui.com/components/progressBar)

## Loading feedback

Chrome checked [Spinner](http://127.0.0.1:6006/?path=/story/ui-feedback-spinner--narrow) and [Skeleton Card](http://127.0.0.1:6006/?path=/story/ui-feedback-skeleton--card) at 320px in Sand light and dark and at 1280px in Sand light. Both fit the viewport, and the skeleton lines retained their width. The spinner rotated and the skeleton pulsed with motion enabled. Both were static with reduced motion. [Once UI Spinner](https://docs.once-ui.com/components/spinner)

## Badge

Chrome checked the four [Badge variants](http://127.0.0.1:6006/?path=/story/ui-feedback-badge--default), verified hover and a two-pixel keyboard outline in **Linked**, and confirmed activation with Enter. **Status and Counts** displayed the status pill, capped count, and eight-pixel dot. The stories fit in Sand light and dark at 320px and Cyan light at 1280px. [Once UI Badge](https://docs.once-ui.com/components/badge)

## Tag selection and shine

Use local Storybook with fictional labels in Sand light and Slate dark. No account is required.

| Story | Route path | Action | Expected result | Actual result |
| --- | --- | --- | --- | --- |
| [Shiny](http://127.0.0.1:6006/?path=/story/ui-feedback-tag--shiny) | `/?path=/story/ui-feedback-tag--shiny` | Hover over **Portfolio**, **Published**, and **Draft**. Keep the pointer still after each sweep. Enable reduced motion and repeat. | A single band in the tag’s color sweeps behind the label and stops while the pointer stays over the tag. Reduced motion skips the sweep. | Passed in Chromium at 320px in Sand light and Slate dark. Reduced motion suppressed the sweep. |
| [Interactive](http://127.0.0.1:6006/?path=/story/ui-feedback-tag--interactive) | `/?path=/story/ui-feedback-tag--interactive` | Tab to **Design** and press Space, then Tab to **Remove Development** and press Enter. | Each action shows a focus outline. Space toggles Design and Enter removes Development. | Passed in both themes. Focus entered each action separately, Space selected Design, and Enter removed Development. |
| [Long Label](http://127.0.0.1:6006/?path=/story/ui-feedback-tag--long-label) | `/?path=/story/ui-feedback-tag--long-label` | Set the viewport to 320px. | The long label wraps inside its border. | Passed at 320px in both themes without horizontal overflow. |

## Status Indicator

In [Colors and Sizes](http://127.0.0.1:6006/?path=/story/ui-feedback-status-indicator--colors-and-sizes), Chrome confirmed six distinct colors in each mode and measured the dots at 8px, 10px, and 12px. The large dot stayed round beside wrapped text, and its accessible name identified the status. The story fit in Sand light and dark at 320px and Cyan light at 1280px. [Once UI StatusIndicator](https://docs.once-ui.com/components/statusIndicator)

## Alert severity and layout

Chrome checked [Narrow Canvas](http://127.0.0.1:6006/?path=/story/ui-feedback-alert--narrow-canvas), **Destructive**, and **Without Icon** at 320px in Sand light and dark and at 1280px in Cyan light. All fit the viewport with one-pixel borders. Both icons had tinted surfaces and distinct severity colors. The no-icon story used one column, and announcements kept their status or alert roles. [Once UI Feedback](https://docs.once-ui.com/components/feedback)

## Banner spacing and action

Chrome checked [With Action](http://127.0.0.1:6006/?path=/story/ui-feedback-banner--with-action) at 320px in Sand light and dark and at 1280px in Cyan light. The banner and action fit all three spacing presets, with side padding of 12px, 16px, and 20px and a one-pixel border. Tab showed the action's two-pixel focus outline and Enter dismissed the announcement. [Once UI Banner](https://docs.once-ui.com/components/banner)

## Empty State

Chrome checked [Narrow](http://127.0.0.1:6006/?path=/story/ui-feedback-empty-state--narrow) and **With Actions** at 320px in Sand light and dark and at 1280px in Cyan light. Both fit the viewport and retained the configured 280px height. The default icon was decorative. Tab focused both actions in order and Enter activated Create project. [Once UI empty data example](https://docs.once-ui.com/data/setup)

## Toast and Sonner

Chrome opened [Toast](http://127.0.0.1:6006/?path=/story/ui-feedback-toast--narrow) and [Sonner](http://127.0.0.1:6006/?path=/story/ui-feedback-sonner--narrow) in Sand light and dark at 320px and Cyan light at 1280px. Both notifications fit the viewport and used a one-pixel border. Alt+T and Tab reached the Toast close button, which showed a two-pixel outline. Enter dismissed it. [Once UI Toast](https://docs.once-ui.com/components/toast)

## Alert Dialog

Chrome checked [Narrow](http://127.0.0.1:6006/?path=/story/ui-feedback-alert-dialog--narrow) in Sand light Compact and Sand dark Spacious at 320px and Cyan light Comfortable at 1280px. The dialog fit the viewport with a one-pixel border and token-based padding. Opening focused Cancel, Shift+Tab wrapped to Continue, and Escape and Continue both closed the dialog and returned focus to Review changes. The checks used reduced motion. [Once UI Dialog](https://docs.once-ui.com/components/dialog)

## Popover

In [With Action](http://127.0.0.1:6006/?path=/story/ui-overlays-popover--with-action), Chrome verified that a wide panel fit at 320px in Sand light and dark and at 1280px in Cyan light. Long text wrapped, the panel retained a one-pixel border, and reduced motion disabled animation. Enter moved focus into the popover, Tab reached its link, and Escape returned focus to the trigger. [Once UI DropdownWrapper](https://docs.once-ui.com/components/dropdownWrapper)

## Tooltip

Chrome checked all five [variants](http://127.0.0.1:6006/?path=/story/ui-overlays-tooltip--variants) on hover in Sand light and dark at 320px and Cyan light at 1280px. The text and solid background colors differed in every variant, the gradient rendered, and animation was off with reduced motion. In **Icon With Long Hint**, Tab showed the tooltip, the text fit the panel, and Escape dismissed it without moving focus. [Once UI Tooltip](https://docs.once-ui.com/components/tooltip)

## Dropdown Menu

Chrome checked [With Submenu](http://127.0.0.1:6006/?path=/story/ui-overlays-dropdown-menu--with-submenu) at 320px in Sand light and dark and at 1280px in Cyan light. Arrow Down skipped the disabled item, Arrow Right opened Export, and the filename wrapped within the viewport. The submenu retained a one-pixel border and skipped animation with reduced motion. Enter closed the menu and returned focus to the trigger. [Once UI Dropdown](https://docs.once-ui.com/components/dropdown)

## Context Menu

Chrome checked [Narrow](http://127.0.0.1:6006/?path=/story/ui-overlays-context-menu--narrow) at 320px in Sand light and dark and at 1280px in Cyan light. Shift+F10 opened the menu, Arrow Down skipped the disabled item, and Escape closed it. Right-click also opened the menu within the viewport. The long filename wrapped, the border measured one pixel, and reduced motion disabled animation. [Once UI Dropdown](https://docs.once-ui.com/components/dropdown)

## Menubar

Chrome checked [Narrow](http://127.0.0.1:6006/?path=/story/ui-overlays-menubar--narrow) at 320px in Sand light and dark and at 1280px in Cyan light. Tab showed a two-pixel trigger outline. Arrow Down opened Portfolio and skipped the disabled item, Arrow Right moved to View, and Escape returned focus to the View trigger. The long filename wrapped, the menu fit the viewport, and reduced motion disabled animation. [Once UI Dropdown](https://docs.once-ui.com/components/dropdown)

## Command

Chrome checked [Narrow](http://127.0.0.1:6006/?path=/story/ui-overlays-command--narrow) at 320px in Sand light and dark and at 1280px in Cyan light. The palette fit the viewport. Tab focused the search field and changed its surface, Arrow Down skipped Archive and highlighted Projects, typing Contact narrowed the list to one result, and an unmatched query displayed the empty message. [Once UI Kbar](https://docs.once-ui.com/modules/kbar)

## Hover Card preview

Chrome checked [Wide Preview](http://127.0.0.1:6006/?path=/story/ui-cards-hover-card--wide-preview) at 320px in Sand light and dark and at 1280px in Cyan light. The card fit the viewport with one-pixel borders and 16px padding. The long label did not overflow. Tab focus and pointer hover opened the preview, and moving focus or the pointer away closed it. Reduced motion disabled animation. [Once UI HoverCard](https://docs.once-ui.com/components/hoverCard)

## Sheet

Chrome checked [Narrow](http://127.0.0.1:6006/?path=/story/ui-overlays-sheet--narrow) and **Bottom** at 320px in Sand light and dark and 1280px in Cyan light. Both fit the viewport, kept a one-pixel edge border, and skipped animation under reduced motion. Opening focused Close with a two-pixel outline. Escape and activating Close returned focus to the trigger. [Once UI Dialog](https://docs.once-ui.com/components/dialog)

## Drawer

Chrome checked [Narrow](http://127.0.0.1:6006/?path=/story/ui-overlays-drawer--narrow) and **Right** at 320px in Sand light and dark and at 1280px in Cyan light. Both panels fit the viewport with a one-pixel edge border and shared header padding. Tab reached Done. Escape and Enter on Done closed the respective panels and returned focus to the trigger. [Once UI Dialog](https://docs.once-ui.com/components/dialog)

## Dialog

Chrome checked [Narrow](http://127.0.0.1:6006/?path=/story/ui-overlays-dialog--narrow) at 320px in Sand light and dark and at 1280px in Cyan light. The panel fit horizontally and used a one-pixel border. Enter opened it and focused Close with a two-pixel outline. Escape closed the dialog and returned focus to the trigger. Reduced motion disabled animation. [Once UI Dialog](https://docs.once-ui.com/components/dialog)

## Radix Dialog

Chrome checked [Narrow](http://127.0.0.1:6006/?path=/story/ui-overlays-radix-dialog--narrow) in Sand light and dark at 320px and Cyan light at 1280px. The panel fit the viewport with a one-pixel border and a two-pixel Close outline. Escape returned focus to the trigger. Reduced motion disabled the entrance animation. [Once UI Dialog](https://docs.once-ui.com/components/dialog)

## Animated Tooltip

Chrome checked [Tracks Pointer](http://127.0.0.1:6006/?path=/story/ui-overlays-animated-tooltip--tracks-pointer) in Sand light and dark at 320px and Sand light at 1280px. The tooltip moved with the pointer and stayed within the viewport. With reduced motion, it stayed centered, showed its arrow, and skipped animation. Tab opened the tooltip, and Escape dismissed it with focus still on Preview. [Once UI Tooltip](https://docs.once-ui.com/components/tooltip)

## Navigation Menu

Chrome checked [With Panel](http://127.0.0.1:6006/?path=/story/ui-overlays-navigation-menu--with-panel) and **Inline Panel** at 320px in Sand light and dark and at 1280px in Cyan light. Both panels fit with a one-pixel border and a solid background. Enter opened Resources, Tab reached the destination, and Escape closed the panel and returned focus. The trigger and link showed two-pixel focus outlines. [Once UI Dropdown](https://docs.once-ui.com/components/dropdown)

## Card and Card Spotlight

Reference: [Once UI Card](https://docs.once-ui.com/components/card). Use the local Storybook with the Sand palette.

| Step | Story and route | Action | Expected | Local Chromium result |
| --- | --- | --- | --- | --- |
| 1 | [Card Spotlight](http://localhost:6017/iframe.html?id=ui-cards-card-spotlight--default&viewMode=story&globals=brand:sand;mode:light), `/iframe.html?id=ui-cards-card-spotlight--default` | Hover in light mode at 1000px and dark mode at 390px. Enable reduced motion. | A soft one-pixel border frames the card. Hover reveals the spotlight when motion is enabled. | Passed. The card fit both widths, the border stayed one pixel, and the glow respected reduced motion. |
| 2 | [Card Accent Backdrop](http://localhost:6017/iframe.html?id=ui-cards-card--accent-backdrop&viewMode=story&globals=brand:sand;mode:light), `/iframe.html?id=ui-cards-card--accent-backdrop` | Open the accent backdrop example. | The card renders the accent gradient on the surface. | Passed. Chromium reported the radial gradient. The six existing Card unit tests also passed. |

## Card layouts and hover previews

Use local Storybook on port 6006. The stories use fictional data and require no account.

| Step | Story | Route path | Action | Expected result | Actual result |
| --- | --- | --- | --- | --- | --- |
| 1 | [Newsletter Section](http://localhost:6006/?path=/story/assistant-sections-newsletter-section--default) | `/?path=/story/assistant-sections-newsletter-section--default` | Open the story at 1280px and then at 390px. | The newsletter copy and subscription control sit side by side on desktop and stack on narrow screens. | Browser check not run. Card unit tests verify that both children participate in the surface grid. |
| 2 | [Card Hover](http://localhost:6006/?path=/story/ui-cards-v2-card--hover) | `/?path=/story/ui-cards-v2-card--hover` | Hover over **Preview a project**, move the pointer away, then use Tab to focus the card. | **Additional project details** opens beside the card on hover, dismisses on pointer exit, and reopens on focus. | Browser check not run. Card unit tests cover pointer entry and exit, focus, and the surface ref. |

## Experience folders

Run local Storybook on port 6006. These stories use fictional data and require no account.

| Step | Story | Route path | Action | Expected result | Actual result |
| --- | --- | --- | --- | --- | --- |
| 1 | [Portfolio Experience](http://localhost:6006/?path=/story/assistant-sections-portfolio-sections--experience) | `/?path=/story/assistant-sections-portfolio-sections--experience` | Hover over **Harbor Library**, move away, then click it. | The inactive folder peeks out while hovered and settles when the pointer leaves. Clicking opens it at the front, with its header and details at the same width. | Not run |
| 2 | [Portfolio Experience](http://localhost:6006/?path=/story/assistant-sections-portfolio-sections--experience) | `/?path=/story/assistant-sections-portfolio-sections--experience` | At 320px, Tab to **Harbor Library**, press Enter, then activate **Reset experience order**. | Focus is visible. Harbor Library opens on Enter. Reset opens **Atlas Studio** and restores the original order. | Not run |
| 3 | [Horizontal Experience](http://localhost:6006/?path=/story/assistant-sections-portfolio-sections--experience-horizontal) | `/?path=/story/assistant-sections-portfolio-sections--experience-horizontal` | At 390px with reduced motion, scroll across the folder row and tap an inactive tab. | The row scrolls to reach every folder. The tapped folder opens immediately and its company and dates remain legible. | Not run |
| 4 | [Folder Stack](http://localhost:6006/?path=/story/ui-display-folder-stack--vertical) | `/?path=/story/ui-display-folder-stack--vertical` | Hover over **Material samples**, click it, then click **Reset document order**. | The file peeks out on hover, opens on click, and resets to **Reading room plans**. | Not run |

## Portfolio content sections

Use local Storybook, choose Slate dark, and select **Small mobile** to repeat the checks at 320px. The examples use fictional content and require no account.

| Story | Route path | Action | Expected result | Actual result |
| --- | --- | --- | --- | --- |
| [Skills](http://127.0.0.1:6006/?path=/story/assistant-sections-portfolio-sections--skills) | `/?path=/story/assistant-sections-portfolio-sections--skills` | Compare **Design** and **Research** at desktop and phone widths. | Gradient cards share a row on desktop and stack on mobile. Tags remain readable and wrap. | Passed in Chromium at 1280px in Slate dark and 390px in Slate light. |
| [Referrals](http://127.0.0.1:6006/?path=/story/assistant-sections-portfolio-sections--referrals) | `/?path=/story/assistant-sections-portfolio-sections--referrals` | Read **Morgan Lee** and **Jamie Rivera** in both widths. | The quote, author and relationship have separate visual levels. Cards fit the canvas. | Passed in the local desktop and 320px canvases. |
| [Projects](http://127.0.0.1:6006/?path=/story/assistant-sections-portfolio-sections--projects) | `/?path=/story/assistant-sections-portfolio-sections--projects` | Compare **The Atlas archive** and **Orbit festival identity**. | The covers and titles align on desktop. Cards stack on mobile. | Passed in the local desktop and 320px canvases. Both covers loaded on desktop. |
| [Blog](http://127.0.0.1:6006/?path=/story/assistant-sections-portfolio-sections--blog) | `/?path=/story/assistant-sections-portfolio-sections--blog` | Open **Studio journal** in both widths. | The lead story has a larger cover and heading. Supporting stories follow in a responsive grid. | Passed in the local desktop and 320px canvases. The three covers loaded on desktop. |
| [Post List](http://127.0.0.1:6006/?path=/story/assistant-sections-portfolio-sections--post-list) | `/?path=/story/assistant-sections-portfolio-sections--post-list` | Scan the two article cards at both widths. | Covers lead each card, followed by metadata, title and summary. The cards fit a phone. | Passed in the local desktop and 320px canvases. |
| [Article](http://127.0.0.1:6006/?path=/story/assistant-sections-portfolio-sections--article) | `/?path=/story/assistant-sections-portfolio-sections--article` | Read **Designing for discovery** in both widths. | The article has a title, metadata, cover and a reading column. | Passed in the local desktop and 320px canvases. |
| [Contents](http://127.0.0.1:6006/?path=/story/assistant-sections-portfolio-sections--contents) | `/?path=/story/assistant-sections-portfolio-sections--contents` | Activate **Selected work**. | The URL hash becomes `#work` and targets the matching heading. The navigation fits on mobile. | Passed in the local desktop canvas. The navigation also fit at 320px. |

## Expandable Cards and Text Reveal Card

Use the local Storybook on port 6017. Reference: [Once UI Accordion](https://docs.once-ui.com/components/accordion).

| Step | Story and route | Action | Expected | Local Chromium result |
| --- | --- | --- | --- | --- |
| 1 | [Expandable Cards](http://localhost:6017/iframe.html?id=ui-cards-expandable-cards--default&viewMode=story&globals=brand:sand), `/iframe.html?id=ui-cards-expandable-cards--default` | Tab to the first card, press Enter to open, Space to close, then click to reopen. Repeat in [With Thumbnail](http://localhost:6017/iframe.html?id=ui-cards-expandable-cards--with-thumbnail&viewMode=story&globals=brand:sand), `/iframe.html?id=ui-cards-expandable-cards--with-thumbnail`. | The title and thumbnail fit, focus is visible, and the details appear under a subtle divider. | Passed in Sand light at 1000px and dark at 320px. At 390px in Sand dark, reduced motion suppressed the opening animation. |
| 2 | [Long Label](http://localhost:6017/iframe.html?id=ui-cards-text-reveal-card--long-label&viewMode=story&globals=brand:sand), `/iframe.html?id=ui-cards-text-reveal-card--long-label` | Tab to the trigger, press Enter to open, Space to close, then click to reopen. Repeat in [With Note](http://localhost:6017/iframe.html?id=ui-cards-text-reveal-card--with-note&viewMode=story&globals=brand:sand), `/iframe.html?id=ui-cards-text-reveal-card--with-note`. | The long label wraps, the focus outline stays inside the card, and the note appears when expanded. | Passed with the same desktop, narrow, and reduced-motion settings as Expandable Cards. |

## Media cards

Reference: [Once UI Card](https://docs.once-ui.com/components/card). Use the local Storybook on port 6017.

| Step | Story and route | Action | Expected | Local Chromium result |
| --- | --- | --- | --- | --- |
| 1 | [Animated Tools Card](http://localhost:6017/iframe.html?id=ui-cards-animated-tools-card--long-description&viewMode=story&globals=brand:sand), `/iframe.html?id=ui-cards-animated-tools-card--long-description` | Hover over the card, then tap it in a touch viewport. | Tiles use subtle outlines and rise on mouse hover. They stay in place on touch and with reduced motion. | Passed in Sand light at 1000px, Sand dark at 320px with touch and 900px with reduced motion, and Cyan light at 900px. |
| 2 | [Focus Cards](http://localhost:6017/iframe.html?id=ui-cards-focus-cards--with-descriptions&viewMode=story&globals=brand:sand), `/iframe.html?id=ui-cards-focus-cards--with-descriptions` | Hover over the first card and check the neighboring image and caption. | Images load and the neighboring card dims on mouse hover. Captions use a subtle separator. Touch and reduced motion keep cards at full opacity. | Passed in all four settings above. |
| 3 | [Hover Overlay Card](http://localhost:6017/iframe.html?id=ui-cards-hover-overlay-card--reverse-images&viewMode=story&globals=brand:sand), `/iframe.html?id=ui-cards-hover-overlay-card--reverse-images` | Hover to swap the images and tap in a narrow touch viewport. | The alternate image appears on mouse hover. The base image remains on touch. Copy stays within the card over the dark gradient. | Both images decoded and the hover and touch checks passed in all four settings above. |

## Content Card and Variant Card

Reference: [Once UI Card](https://docs.once-ui.com/components/card). Use the local Storybook on port 6017.

| Step | Story and route | Action | Expected | Local Chromium result |
| --- | --- | --- | --- | --- |
| 1 | [Long Content](http://localhost:6017/iframe.html?id=ui-cards-content-card--long-content&viewMode=story), `/iframe.html?id=ui-cards-content-card--long-content` | Narrow the viewport and read the headline and description. | The card grows if needed and the text wraps with a one-pixel border. | Passed in Sand light at 1000px, Sand dark at 320px, and Cyan light at 390px. |
| 2 | [Interactive](http://localhost:6017/iframe.html?id=ui-cards-content-card--interactive&viewMode=story), `/iframe.html?id=ui-cards-content-card--interactive` | Tab to the card and activate with Enter and Space. | The card shows focus and each key triggers the action. | Chromium confirmed the focus outline in all three settings above. |
| 3 | [Variant Card Glass](http://localhost:6017/iframe.html?id=ui-cards-variant-card--glass&viewMode=story), `/iframe.html?id=ui-cards-variant-card--glass` | Compare Glass with [Elevated](http://localhost:6017/iframe.html?id=ui-cards-variant-card--elevated&viewMode=story), `/iframe.html?id=ui-cards-variant-card--elevated`. | Both fit within the viewport. Glass retains backdrop blur and Elevated retains its shadow. | Passed in all three settings above. |
