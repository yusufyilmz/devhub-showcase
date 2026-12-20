---
name: repo-business
description: "Use when a change touches who can see, edit, publish, transfer or
  download a portfolio or CV, or onboarding, usernames and portfolio settings.
  Gives the business rules that must keep holding."
---

# MyDevStudio business

These rules protect people's private work. A change that looks visual can still expose a draft or a hidden field.

Read [the product direction](../repo-product-direction/references/product-model.md) for the PageForge, Studio and app-page model, then [the portfolio rules](references/product.md). For publishing, sharing, CV downloads, history or redirects, also read [portfolio publication](../../../docs/dev-studio/publication.md).

Trace requested behavior from the route in `apps/my-dev-studio/src/app` through the view, service, validator, and repository before changing it. Test the owner, an anonymous visitor, and an unauthorized user. Preserve independent portfolio and PDF choices. Publishing or transferring a real portfolio needs its own request. A styling or code task does not include it.
