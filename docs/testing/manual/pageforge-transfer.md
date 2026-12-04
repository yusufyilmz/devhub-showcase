# PageForge import and export

Use [Sites](http://localhost:3001/studio/sites) with disposable accounts and a test portfolio. Enable PageForge and apply its migrations.

1. Make a portfolio website publication with fictional About and Projects content. Edit those fields privately without updating the publication. Open **Import a site**, choose **Review published portfolio**, and confirm that the review shows the publicly available versions. Portfolio email, phone, private projects, CV variants and reviews stay in the portfolio.
2. Select a private draft field and choose **Review selected draft fields**. Confirm that only the selected field contributes content. Edit it in the original workspace before applying and confirm the import asks for a fresh review.
3. Review the pages and imported text, provide an available site handle and confirm. Open the independent draft in the Page Builder. Check that its public route returns 404. Repeat using a site or page count over the plan limit and confirm that no new draft appears.
4. In an existing site's settings, choose **Download configuration**. Inspect the JSON for layouts, regions and internal navigation without authored copy, original slugs, asset IDs or external destinations. Confirm **Download with content** and inspect the authored text and links. Assets, collections and release history remain outside the file.
5. Reimport the configuration and the content export as separate drafts. Follow the internal page links in the editor preview. Use an unsupported version or a file referencing a nonexistent page and confirm that review rejects it.
6. Preview a legacy PageForge JSON file with hero, main and sidebar sections. Verify that sidebar content maps to Aside and adapted blocks display as editable prose. Check the source portfolio, editor, chat and CV routes after import.

A file can be up to 500 KB. The existing builder validates links and enforces current plan limits during draft creation. Content exports require a confirmed owner and an explicit confirmation.
