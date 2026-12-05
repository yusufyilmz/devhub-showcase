---
name: mydevstudio-business
description: Implement or review MyDevStudio business behavior. Use for
  onboarding, portfolios, usernames, owner editing, publication, managed
  profiles, transfers, language/theme choices, CV downloads and privacy
  boundaries.
---

# MyDevStudio business

Read [the product direction](../mydevstudio-product-direction/references/product-model.md) for the PageForge, Studio and app-page model, then [the portfolio rules](references/product.md). Trace requested behavior from the route in `apps/my-dev-studio/app` through the view, service, validator, and repository before changing it. Test the owner, an anonymous visitor, and an unauthorized user. Preserve independent portfolio and PDF choices. Do not infer publication or an ownership transfer from a styling or code request.
