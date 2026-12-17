# theparley.co.uk

Static website for the parley Ltd, hosted on Cloudflare Pages (free plan).

* Plain HTML/CSS/JS, no build step. Cloudflare Pages settings: build command empty, output directory `/`.
* Pages: `index.html`, `thefetool/`, `navigating-afas/`, `404.html`.
* Shared styles and scripts: `assets/site.css`, `assets/site.js`. Images in `assets/img`, videos in `assets/video`.
* `_redirects` keeps old Wix URLs working; `_headers` sets security and cache headers.
* Links to Single Source Works carry `utm_source=theparley` and a `utm_campaign` per placement.

See [MIGRATION.md](MIGRATION.md) for moving the domain from Wix.

**After editing `assets/site.css` or `assets/site.js`**, bump the `?v=` value on their links in every page, because browsers cache assets for a week.
