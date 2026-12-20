# Private CV versions and job drafts

## When to read

Read this before changing saved CV versions or job tailoring. For click-by-click checks, use [CV versions](../testing/manual-testing.md#cv-versions) and [job-specific CVs](../testing/manual-testing.md#job-cv).

## Versions

Each version is an independent private snapshot with its own title, summary, selected items, section order, language and layout. Saving a version never saves, publishes or replaces the portfolio or public CV. Later profile edits do not reach existing versions. Create a fresh version to use newer content.

An account can keep eight versions, up to 2 MB in total. The library has its own revision number. A stale save returns a conflict and keeps the local edits on screen. The library has no browser recovery, so stay on the screen if saving fails.

## Job tailoring

Matching compares words in the job description with existing experience and project text. It runs locally, adds no qualifications and does not claim that requirements are met. Nothing is selected by default. The chosen items create a new version, and the source version stays unchanged.

## Access

The editor loads and saves through `loadCvLibraryAction` and `saveCvLibraryAction`. Private PDFs come from `/api/cv-variants/{id}/pdf`. The server takes the owner from the confirmed session, and row policies limit each account to its own library. Managers cannot use an owner's library from a managed portfolio. Public routes never expose versions.

The `20261103110000_private_cv_variants.sql` migration creates the storage. If it is missing, the library shows as unavailable and the rest of the editor keeps working.
