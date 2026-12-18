# Moving theparley.co.uk from Wix to Cloudflare

**Steps 1 to 4 were completed on 18 Dec 2026.** www.theparley.co.uk now serves the new site from Cloudflare Pages, theparley.co.uk redirects to www, and email was tested and works.

Final state:

* Nameservers (set in IONOS): `dexter.ns.cloudflare.com`, `maleah.ns.cloudflare.com`. To undo, put back `ns12.wixdns.net` and `ns13.wixdns.net`.
* Cloudflare DNS: `@` and `www` are CNAMEs to `theparley-newwebsite.pages.dev` (proxied), plus MX, SPF and `autodiscover` for Microsoft 365 (DNS only).
* Pages custom domains: `theparley.co.uk` and `www.theparley.co.uk`, both active with SSL.
* Redirect rule "root to www": `https://theparley.co.uk/*` goes to `https://www.theparley.co.uk/${1}` (301, query string kept).

Wix: auto-renew on the Premium Plan (Light) was turned off on 18 Dec 2026, so it lapses on 7 Jan 2027 with no further payment. A screenshot is saved in the project files as `wix-auto-renew-off-2026-12-18.png`.

## What you have today (DNS re-checked 18 Dec 2026)

| Thing | Where it is now |
|---|---|
| Domain registration | **IONOS**, in Rob's own IONOS account (Wix shows the domain as "Connected", confirmed 18 Dec 2026). Expires 13 Sep 2027. The nameserver change in step 4 is made in IONOS. |
| DNS (nameservers) | Wix: `ns12.wixdns.net`, `ns13.wixdns.net` |
| Website | Wix |
| Email (rob@theparley.co.uk) | **Microsoft 365.** Only the DNS lives at Wix: MX `theparley-co-uk.mail.protection.outlook.com` and SPF `v=spf1 include:spf.protection.outlook.com -all` |

Email is the one thing that can break. Moving DNS without copying the Microsoft 365 records would stop your email. The steps below copy them first.

## The new site

* Plain HTML and CSS with no build step and no framework, so there's nothing to update or patch.
* Hosted on **Cloudflare Pages (free plan)**: unlimited bandwidth, free SSL, and 500 deploys a month.
* There are no forms, bookings, blog or shop on the current site, so nothing Wix-specific needs replacing. Contact is by email link, as it is now.
* Old Wix addresses redirect to the new pages (see `_redirects`). For example `/copy-of-navigating-afas` goes to `/navigating-afas`.
* Every link to Single Source Works is tagged `utm_source=theparley`, with `utm_campaign` showing where on the site the click came from (`nav`, `footer`, `home-feature`, `fetool-page` or `afas-page`). These visits show up in the Single Source Works analytics.

## Step 1: Create the Cloudflare account and Pages project (about 10 minutes)

1. Sign up at dash.cloudflare.com (the free plan is fine).
2. Go to **Workers & Pages > Create > Pages**.
3. Choose one of these:
   * **Connect to Git (recommended):** pick the GitHub repository, leave the build command empty, and set the output directory to `/`. Every change merged on GitHub then goes live automatically.
   * **Upload assets:** drag in the unzipped site folder. This is fine for a one-off, but you'll need to re-upload after every change.
4. Name the project `theparley-newwebsite`. The site appears at `https://theparley-newwebsite.pages.dev`. This is the preview to check before anything changes on the domain.

## Step 2: Add the domain to Cloudflare DNS (still no change to the live site)

1. In Cloudflare, click **Add a domain**, enter `theparley.co.uk` and choose the Free plan.
2. Cloudflare scans the existing records. Check that this list is there, and add anything missing:

| Type | Name | Content | Proxy |
|---|---|---|---|
| MX | @ | theparley-co-uk.mail.protection.outlook.com (priority 0) | DNS only |
| TXT | @ | v=spf1 include:spf.protection.outlook.com -all | n/a |

   These are the only email records that exist today (checked on 18 Dec 2026). Microsoft also recommends this one, which helps Outlook set itself up; it's safe to add:

| Type | Name | Content | Proxy |
|---|---|---|---|
| CNAME | autodiscover | autodiscover.outlook.com | DNS only |

   Also copy any other TXT records shown in Wix > Domains > Manage DNS records (for example an `MS=` verification record). Use Wix's **Export DNS records** button so nothing is missed. Delete the Wix A records and the `www` CNAME (`cdn3.wixdns.net`) that Cloudflare imports.
3. Cloudflare gives you two nameservers, such as `xxx.ns.cloudflare.com`. Note them down.

## Step 3: Connect the domain to the Pages project

In the Pages project, go to **Custom domains > Set up a domain** and add both `theparley.co.uk` and `www.theparley.co.uk`. Cloudflare creates the records once the nameservers switch over in step 4.

The site's main address is `https://www.theparley.co.uk` (the canonical tags and sitemap use it). To send `theparley.co.uk` to it, go to the domain in Cloudflare > **Rules > Redirect Rules > Create rule** and pick the template **Redirect from root to WWW** (301, keep the path and query string).

## Step 4: The swap (best done on a quiet day)

Change the nameservers to the two Cloudflare ones.

* **If Wix manages the domain:** go to Wix > Domains > ⋯ > Manage DNS records > Nameservers > **Use custom nameservers**, then enter both Cloudflare nameservers. Wix says to unassign the domain from the site first.
* **If it's in your IONOS account:** go to IONOS > Domains > theparley.co.uk > Nameservers > **Use custom nameservers**.

The change usually takes effect within an hour, and Wix allows up to 48 hours. During that time some visitors see Wix and some see the new site. Both work, so there is no downtime.

**Check straight afterwards:** send yourself an email from an outside account (such as Gmail) and reply to it. Then open https://www.theparley.co.uk and confirm the padlock shows.

**To undo it:** put the Wix nameservers back. In Wix this is **Reset to Wix**.

## Step 5: After a week, tidy up

* Cancel the Wix Premium plan, but **not** the domain if Wix manages it.
* Optional: transfer the domain registration to Cloudflare Registrar, which charges cost price and no transfer fee. For a .co.uk domain, start the transfer in Cloudflare, check out, and **then** ask the current registrar to change the IPS tag to `CLOUDFLARE`. Doing it in the other order gets the transfer rejected.
* Optional: turn on **Cloudflare Web Analytics** (free and cookieless, so no cookie banner is needed) under Analytics & Logs > Web Analytics.

## Editing the site later

Ask Claude in this project ("change the fetool wording", "add a page about…"). Claude edits the files on GitHub, and Cloudflare deploys the change in about a minute.

Sources: [Wix: changing nameservers](https://support.wix.com/en/article/changing-nameserver-ns-records-for-a-wix-domain), [Cloudflare: transferring a .uk domain](https://developers.cloudflare.com/registrar/get-started/transfer-uk-domain/), [Cloudflare Pages limits](https://developers.cloudflare.com/pages/platform/limits).
