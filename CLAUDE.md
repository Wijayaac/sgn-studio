# SGN Studio

Marketing site for SGN Studio, an architecture, construction and interior design company in Denpasar, Bali.
All visitor-facing copy is in Indonesian (some labels in English). Keep new copy Indonesian.

## Stack
Next.js 14.1 (App Router), React 18, TypeScript, CSS Modules, nodemailer, Cloudflare Turnstile. No database, no tests.

## Commands
- `npm run dev`: local server on :3000
- `npm run build`: production build
- `npm run lint`

## Layout
- `src/app/`: routes `/` (`page.tsx`, contact form at `#contact` above the CTA), `/thank-you`; `/contact` redirects to `/#contact`; `layout.tsx` holds Header, Footer, fonts (Poppins), Google Analytics
- `/about` (vision, mission, founder) and `/projects`, `/projects/[slug]` (case studies). Project text, years and image sizes live in `src/app/lib/projects.ts`; images in `public/projects/<slug>/`, shown by `components/Gallery` (masonry + lightbox)
- `src/app/lib/action.ts`: `sendEmail` server action (Gmail SMTP)
- `src/components/<Name>/`: `Name.tsx`, `Name.module.css`, `index.ts`
- `public/portfolios/`: project photos; the list is hardcoded in `Portfolio.tsx`, filter buttons are not wired up
- Global utilities (`.section`, `.btn`, `.h2`, `.h4`) in `globals.css`; desktop breakpoint 992px
- Scroll fade: add `data-fade` to a home page block (`components/FadeIn`); the banner fades with CSS. Smooth scroll is in `globals.css`
- Alias `@/*` > `src/*`

## Env vars (names only)
`SMTP_USERNAME`, `SMTP_PASSWORD` (Gmail app password), `NEXT_PUBLIC_GOOGLE_ANALYTICS`, `NEXT_PUBLIC_TURNSTILE_SITE_KEY` (read at build time), `TURNSTILE_SECRET_KEY`. See `.env.example`.

## Contacts used in the site
Email `Sgnstudio09@gmail.com` (form recipient, footer), WhatsApp +62 812 3936 1110, Instagram `sgn.studio`.

## Contact form
`ContactForm.tsx` (on the home page) > `sendEmail` > redirect `/thank-you`. Expected volume: under 10/day, 100/month.

- Project type and budget options live in `src/app/lib/options.ts`, shared by the form and the action
- The action validates input, verifies the Turnstile token, then sends a plain text email. It returns `{ error }` on failure and redirects only on success
- Without both Turnstile keys every submission is rejected
- Known problem: `.env` is committed to git (`.gitignore` only covers `.env*.local`)

## Git
`main` is the default branch, `development` also exists on origin. Commit style: `Add : ...`, `Update : ...`.
