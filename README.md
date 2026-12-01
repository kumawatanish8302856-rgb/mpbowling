# Madhya Pradesh Bowling Association

A responsive, multi-page React website for Madhya Pradesh Bowling Association (MPBA). It is built with React, Vite and React Router, and is configured for free static hosting on Cloudflare Pages.

## Run locally

```sh
npm install
npm run dev
```

Copy `.env.example` to `.env.local` and set `VITE_SITE_URL` and `VITE_WEB3FORMS_KEY`. The Vite development server reads those values. The contact form uses Web3Forms; its access key is intended for browser use and is not a private server secret. Do not put private credentials in any `VITE_` variable.

## Languages

On the first visit, choose English or Hindi before entering the site. Your choice is saved in this browser for future visits; use the language button in the site navigation to switch later.

## Deploy a free preview on Cloudflare Pages

1. Push this project to a GitHub repository.
2. In Cloudflare, open **Workers & Pages → Create application → Pages → Connect to Git** and choose the repository.
3. Use these build settings:
   - Build command: `npm run build`
   - Build output directory: `dist`
4. Add these environment variables in the Cloudflare Pages project settings for the preview and production environments:
   - `VITE_SITE_URL`: your project URL, for example `https://yourproject.pages.dev`
   - `VITE_WEB3FORMS_KEY`: the access key from your Web3Forms form setup
5. Save and deploy. The `postbuild` script creates the sitemap and robots file using `VITE_SITE_URL`.

When `VITE_SITE_URL` contains `.pages.dev`, the built page uses `noindex, nofollow` and `robots.txt` disallows crawling. Once `VITE_SITE_URL` is a custom domain, a new build automatically switches to `index, follow`, allows crawling and includes the sitemap URL. Set the value in Cloudflare's build environment and redeploy whenever it changes.

## When I buy the domain

1. Add the custom domain in the Cloudflare Pages project.
2. Configure the DNS records Cloudflare Pages provides.
3. Choose either the apex domain or `www` as canonical and set `VITE_SITE_URL` to that HTTPS origin (no path or route).
4. Set up a Cloudflare 301 redirect from the other hostname to the canonical hostname.
5. Redeploy so canonical tags, Open Graph URLs, JSON-LD URLs, `robots.txt` and `sitemap.xml` use the custom domain.
6. Add the domain to Google Search Console and submit `https://your-domain.example/sitemap.xml`.

## Security and verification

`public/_headers` sets a Content Security Policy, HSTS, MIME-sniffing protection, clickjacking protection, a strict referrer policy and a restrictive permissions policy. The policy permits the app itself plus Google Fonts, Wikimedia images and the Web3Forms endpoint used by the current site. `public/_redirects` provides the React Router SPA fallback.

The GitHub Actions workflow runs `npm ci`, `npm audit --audit-level=high`, lint and build checks on pull requests. Dependabot checks npm packages and GitHub Actions weekly.

The `public/.well-known/security.txt` contact is a placeholder and must be replaced with a monitored security-reporting email. The displayed contact form will not submit until `VITE_WEB3FORMS_KEY` is configured. The supplied September 2026 lawn-ball selection-trial notice is a text summary, not the signed source document. The registration-number lookup is not connected to a membership database. Confirm the association contact details and replace illustrative imagery/placeholders before launch.
