# Paravind's portfolio

An accessible, responsive Next.js portfolio. The current static build remains in `dist/`; the Next.js source lives in `app/` and `components/`.

## Run locally

Install Node.js 20 or later, then run `npm install` and `npm run dev`. Open http://localhost:3000. Run `npm run build` to produce the static site in `out/`; serve that folder with a static web server.

## Deploy on Vercel

For GitHub Pages, set `NEXT_PUBLIC_BASE_PATH=/PortfolioWebDev` and `NEXT_PUBLIC_SITE_URL=https://paravindkumarvishwakarma.github.io/PortfolioWebDev` when building. Publish the contents of `out/` at the repository root and retain a `.nojekyll` file. For Vercel, set the project root to `nextjs-portfolio`, leave `NEXT_PUBLIC_BASE_PATH` empty, and set `NEXT_PUBLIC_SITE_URL` to the final HTTPS URL. Test the contact form on the deployed domain.

The contact form sends submissions directly to Web3Forms. The form access key in `components/Portfolio.tsx` is intentionally public and identifies the destination form. Web3Forms processes the submitted details and delivers them by email. The honeypot is a basic spam deterrent, not a guarantee. Test delivery after deploying.

## Content to verify

Project ideas and unverified technologies are explicitly labeled. Replace placeholders with confirmed descriptions, screenshots, repository/demo URLs, and credential links. GitHub statistics are loaded from the public GitHub API. The contribution calendar fetches public GitHub activity from the third-party github-contributions-api.jogruber.de service; rate limits, service outages, or network access can make it temporarily unavailable. The portrait and résumé are existing assets in `public/`. Update `NEXT_PUBLIC_SITE_URL` before publishing.
