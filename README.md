# the5vs-site-src

Source of truth for the The5Vs public site, the page readers are sent to (the5vs-site.vercel.app).

Every change to that page goes through a commit here. Vercel deploys `main` on push.

- `index.html` - the whole page: markup, styles link and script in one file, Arabic, RTL.
- `assets/` - the stylesheet, the favicon and the two hero images the page loads.
- `fonts/` - the four woff2 files `assets/style.css` points at.
- `vercel.json` - the two headers the live page serves beyond Vercel's defaults: Strict-Transport-Security and Access-Control-Allow-Origin.

Do not edit the deployed copy by hand. If a price or a claim changes, change it here and let the deploy run.

Pricing shape (set 11 December 2026): zero setup fee, 1,500 EGP a month, first invoice after two weeks, cancel anytime, price fixed for twelve months for anyone starting before 31 December 2026.
