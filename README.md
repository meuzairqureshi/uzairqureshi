# Uzair Qureshi — Personal Portfolio

Single-page portfolio built with Next.js 15 (App Router), TypeScript,
Tailwind CSS, Framer Motion and Lucide icons.

## Run it

```bash
npm install
npm run dev     # http://localhost:3000
```

Production:

```bash
npm run build
npm start
```

## What to replace

| What | Where |
|---|---|
| Email and all social links (LinkedIn, Instagram, Facebook, TikTok, X, YouTube) | `lib/site.ts` (top of file) |
| Your portrait | replace `public/portrait.jpg` (portrait orientation, 900×1125px or larger) |
| Domain names in the portfolio | `domains` array in `lib/site.ts` |
| Where "Make an Offer" sends visitors | built automatically from the domain name (e.g. `https://cloudgaming.io`). Add a `url:` field to a domain in `lib/site.ts` to point somewhere else, e.g. an Afternic or Dan.com listing |
| The "And more…" card text | `moreDomains` in `lib/site.ts` |
| Services in the contact form | `services` array in `lib/site.ts` |
| "Who is Uzair Qureshi?" answers (used for Google + AI results) | `faq` array in `lib/site.ts` |
| Contact form delivery (optional) | `FORM_ENDPOINT` at the top of `components/sections/Contact.tsx` |
| Share image | `public/og-image.png` (1200×630) |

## Deploy

Push the folder to GitHub, then import the repo on vercel.com.
No environment variables and no database are required.

## Notes

- The contact form has no backend. By default it opens the visitor's email
  app with the message prefilled. Paste a Formspree / Web3Forms URL into
  `FORM_ENDPOINT` for real inbox delivery.
- Every email link also copies the address to the clipboard and offers a
  Gmail compose link, because not every device has a `mailto:` handler
  installed. See `components/ui/EmailLink.tsx`.
- All animations respect `prefers-reduced-motion`.
- SEO metadata lives in `app/layout.tsx`; structured data in `lib/seo.ts`
  (Person, WebSite, ProfilePage, ProfessionalService and FAQPage schema).
- The "Who is Uzair Qureshi?" section and the FAQ schema share the same text
  from `lib/site.ts`, so search engines and AI assistants read exactly what
  visitors see. Edit the answers in one place only.
