# Featured engineer portfolio

**Scope/status:** Published engineer portfolio layout and featured introduction,
including the résumé and contact actions, experience folders, and language cards.

**Prerequisites:** Use the local Playwright fixture for the main portfolio and
the Storybook engineer preview. Use the
[shared setup and result rules](index.md#before-you-start).

| Step | Clickable URL                                                                                     | Route path                                          | Action                                                                              | Expected result                                                                                         | Actual result / evidence                                                                                                 |
| ---- | ------------------------------------------------------------------------------------------------- | --------------------------------------------------- | ----------------------------------------------------------------------------------- | ------------------------------------------------------------------------------------------------------- | ------------------------------------------------------------------------------------------------------------------------ |
| 1    | [Main portfolio](http://localhost:3100/yusufyilmz)                                                | `/yusufyilmz`                                       | Open at desktop and phone widths. Inspect Selected work and follow Explore my work. | The hero and work list sit side by side on desktop and stack on phones. The action scrolls to Projects. | Passed in Chromium at 1440px and 390px. The work link reached Projects and the layout fit the viewport.                  |
| 2    | [CV PDF](http://localhost:3100/yusufyilmz/cv.pdf)                                                 | `/yusufyilmz/cv.pdf`                                | Open Download CV from the hero.                                                     | The linked route serves the published PDF.                                                              | Passed in the local fixture. The hero linked the CV and the route returned HTTP 200 with application/pdf.                |
| 3    | [Featured Storybook page](http://127.0.0.1:6006/?path=/story/pages-engineer-portfolio--spotlight) | `/?path=/story/pages-engineer-portfolio--spotlight` | Compare light and dark. Enable reduced motion and refresh.                          | The wash follows the palette. Reduced motion displays the full backdrop immediately.                    | Passed in the light and dark Storybook previews. The local main portfolio backdrop had no animation with reduced motion. |
| 4    | [Standard Storybook page](http://127.0.0.1:6006/?path=/story/pages-engineer-portfolio--published) | `/?path=/story/pages-engineer-portfolio--published` | Compare the standard Engineer preview.                                              | The standard Engineer layout uses its existing hero.                                                    | Passed in Storybook. The existing orbit was present and the featured work panel was absent.                              |

On the main portfolio, also check that the intro and hero buttons have readable letter spacing and that the decorative backdrop stays behind the content at both viewport widths.

## Section layout

Open the fictional [Section Layout story](http://127.0.0.1:6006/?path=/story/assistant-portfolio-engineer-page--section-layout) at
`/?path=/story/assistant-portfolio-engineer-page--section-layout`.

| Action                                                                                               | Expected result                                                                                                                                                                                   | Evidence                                                                                                                                |
| ---------------------------------------------------------------------------------------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | --------------------------------------------------------------------------------------------------------------------------------------- |
| Compare adjacent sections and the footer at 1280px and 390px using comfortable spacing.              | Sections and the footer have a 64px gap on desktop and a 48px gap at phone width.                                                                                                                 | Chromium measured a 64px gap in dark mode and a 48px gap in light mode.                                                                 |
| Inspect the Languages section and the About Me actions at both widths.                               | Each card shows the language and its saved proficiency. The cards use three columns at 1280px and one at 390px. The centered résumé and contact controls fit without overflow and wrap on phones. | Passed in both Chromium layouts.                                                                                                        |
| Select Harbor Library by click or keyboard. Compare the header surfaces with the Atlas project card. | The selected header moves together with the expanded details. Company names align left, dates align right, and inactive headers use the project card surface color.                               | A desktop click and mobile keyboard selection moved the header and opened the details. Header and project colors matched in both modes. |

## Résumé preview

On the [fixture portfolio](http://127.0.0.1:3100/yusufyilmz), open **View my Resume** in About Me. The link opens `/yusufyilmz/cv.pdf?view=1` in a new tab. Confirm that Chrome displays its PDF viewer. Use **Download CV** in the featured hero to compare the download at `/yusufyilmz/cv.pdf`.

The fixture link target, valid PDF bytes, and `inline` and `attachment` response headers were verified on the production build. Chrome viewer interaction was unavailable in the test environment.

Return to the [manual testing index](index.md).
