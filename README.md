# Vicky Gross — vickygross.com

Executive coaching and HR consulting website for **Vicky Gross**.

## Stack

- [Astro](https://astro.build) 6
- Tailwind CSS 4
- Content config in `src/data/site.ts`

## Development

```bash
npm install
npm run dev
```

Open [http://localhost:4321](http://localhost:4321).

## Build

```bash
npm run build
npm run preview
```

## Before launch

1. **Contact form** — Replace `https://formspree.io/f/PLACEHOLDER` in `src/components/ContactForm.astro` with your Formspree (or Netlify Forms) endpoint.
2. **Email** — Update `site.email` in `src/data/site.ts` if `hello@vickygross.com` is not yet live.
3. **YouTube** — Set `site.social.youtube` when The Gross Perspective channel is live; replace placeholder cards with embeds if desired.
4. **Placeholders** — Fill in coaching pricing, endurance details, and programme design scope in `src/data/site.ts`.
5. **Deploy** — Connect repo to Vercel or Netlify and point `vickygross.com` DNS.

## Pages

| Route | Page |
|---|---|
| `/` | Home |
| `/about` | About |
| `/services` | Services |
| `/perspective` | The Gross Perspective |
| `/speaking` | Speaking |
| `/contact` | Contact |

## Images

Curated photos live in `public/images/`. Original assets remain in `Images/` (Instagram archive in `Images/_archive/`).
