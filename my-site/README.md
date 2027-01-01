# My site

Run locally (Node 24): `npm install`, then `npm run dev`.

## Adding content
- Blog post: new .md file in `src/content/blog/` (`draft: true` hides it)
- Project: new .md file in `src/content/projects/`
- Link group: new .md file in `src/content/links/`
- Photo: put the image and a matching .md file in `src/content/photos/`

Copy the sample file in each folder. Change your name in `src/layouts/Base.astro`,
and your domain in `astro.config.mjs`.

## Deploy
Push to GitHub, then in Cloudflare: Workers & Pages > Create application > import the repo.
- Workers: build `npm run build`, deploy `npx wrangler deploy`
  (the `name` in wrangler.jsonc must match the Worker name)
- Pages: build `npm run build`, output directory `dist` (wrangler.jsonc not needed)
