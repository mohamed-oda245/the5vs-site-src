# the5vs-site-src

Source of truth for the The5Vs public site (the page at the5vs-agency.vercel.app).

Every change to the public site goes through a commit here. Vercel deploys `main` on push.

- `index.html` - the whole page: markup, styles and script in one file, English and Arabic.
- `assets/` - the images, fonts and the voice demo the page loads. Paths in the page are relative to the root.
- `vercel.json` - the headers the live page serves with.

Do not edit the deployed copy by hand. If a price or a claim changes, change it here and let the deploy run, so the page and its history stay in one place.

Pricing shape (set 11 December 2026): zero setup fee, 1,500 EGP a month, first invoice after two weeks, cancel anytime, price fixed for twelve months for anyone starting before 31 December 2026.
