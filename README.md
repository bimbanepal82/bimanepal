# bimanepal

This repository contains the static website files for BIMBA NEPAL, ready to publish at `bimba.org.np`.

Files:
- `index.html`
- `css/styles.css`
- `js/script.js`
- `package.json`
- `.gitignore`

## Local preview
Run from the project root:

```bash
npm start
```

Then open `http://localhost:8000`.

## Cloudflare Pages deployment
1. Push this repository to GitHub on branch `main`.
2. In Cloudflare, create a new Pages project and connect the repo.
3. Select branch `main`.
4. Set the framework preset to `None`.
5. Leave build command blank.
6. Leave build output directory blank or use `/`.
7. Deploy.

## Domain setup
1. Add `bimba.org.np` as a custom domain in Cloudflare Pages.
2. Add `www.bimba.org.np` if you want a www version.
3. Use Cloudflare DNS with the provided Pages records.

## Email forwarding
Use Cloudflare Email Routing to forward messages from `info@bimba.org.np` to your real mailbox.
