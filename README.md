# the5vs-site-src

Source of truth for the The5Vs public site, the page readers are sent to (the5vs-site.vercel.app).

Every change to that page goes through a commit here. Vercel deploys `main` on push.

- `index.html` - the whole page: markup, styles link and script in one file, Arabic, RTL.
- `assets/` - the stylesheet, the favicon and the two hero images the page loads.
- `fonts/` - the four woff2 files `assets/style.css` points at.
- `vercel.json` - the two headers the live page serves beyond Vercel's defaults: Strict-Transport-Security and Access-Control-Allow-Origin.

Do not edit the deployed copy by hand. If a price or a claim changes, change it here and let the deploy run.

Pricing shape (set 11 December 2026): zero setup fee, 1,500 EGP a month, first invoice after two weeks, cancel anytime, price fixed for twelve months for anyone starting before 31 December 2026.

## Tests

    npm test          # or: node test/site.test.js

Twelve checks on the files in this repo, because the failures that matter on a public
site are silent: it still loads when two pages disagree on the price. The price is the
approved 1,500 a month on both the Arabic and the English page and the two agree on
every number they quote; the retired 9,000 appears nowhere; no percentage, multiplier,
case study or testimonial claim; both pages still say there are no client results yet;
the "starts before 31 December" price lock has not expired; internal links resolve; the
WhatsApp number is the verified one; no key or placeholder text is on a page.

Run `npm test` before publishing. The price-lock check turns red at midnight in Cairo
at the start of 31 December 2026. Update the offer before publishing again if it fails.
The Arabic About page links to the English homepage; there is no English About page.

Check the status from a fresh request to the live URL, not a cached preview.
On 16 December 2026, a preview showed an English About page while a direct request
to `/en/about/` returned 404. For deploy checks, compare the response with the
expected files as well as checking the status.
