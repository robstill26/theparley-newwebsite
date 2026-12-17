# theparley.co.uk

Static website for the parley Ltd, hosted on Cloudflare Pages (free plan).

* Plain HTML/CSS/JS, no build step. Cloudflare Pages settings: build command empty, output directory `/`.
* Pages: `index.html`, `thefetool/`, `navigating-afas/`, `404.html`.
* Shared styles and scripts: `assets/site-202612171741b.css`, `assets/site-202612171534.js` (the date-stamp in the name is a cache-buster). Images in `assets/img`, videos in `assets/video`.
* `_redirects` keeps old Wix URLs working; `_headers` sets security and cache headers.
* Links to Single Source Works carry `utm_source=theparley` and a `utm_campaign` per placement.

See [MIGRATION.md](MIGRATION.md) for moving the domain from Wix.

**After editing the CSS or JS**, rename the file with a new date-stamp and update the link in every page, so browsers and Cloudflare don't serve the old copy. Do the same for any image or video you replace.
