# Paravind's portfolio

An accessible, responsive Next.js portfolio. The current static build remains in `dist/`; the Next.js source lives in `app/` and `components/`.

## Run locally

Install Node.js 20 or later, then run `npm install` and `npm run dev`. Open http://localhost:3000. Run `npm run build` to check a production build and `npm start` to serve it.

## Deploy on Vercel

Import this repository into Vercel and set the project root to `nextjs-portfolio` when using the GitHub repository. Vercel detects Next.js automatically. Set `NEXT_PUBLIC_SITE_URL` to the final HTTPS URL so the sitemap, canonical metadata, and social previews use the correct domain. Deploy, then verify the contact form on the deployed domain. The existing static site at the repository root is independent of this Next.js app; GitHub Pages alone cannot run its server route.

The contact form posts to FormSubmit, as in the previous site. FormSubmit may require email activation and redirects to its own confirmation page. Test delivery before relying on it. The honeypot is a basic spam deterrent, not a guarantee. No messages are sent by the portfolio server.

## Content to verify

Project ideas and unverified technologies are explicitly labeled. Replace placeholders with confirmed descriptions, screenshots, repository/demo URLs, and credential links. GitHub statistics are loaded from the public GitHub API. The contribution calendar reads date and intensity values from GitHub's public profile calendar through a server route and caches them for up to an hour; changes to GitHub's page format, rate limits, or network access can make it temporarily unavailable. The portrait and résumé are existing assets in `public/`. Update `NEXT_PUBLIC_SITE_URL` before publishing.
