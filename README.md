# SIASA POA – Chanuka Civic Education Web App

Siasa Poa is a public-facing landing experience for Chanuka Association’s nationwide civic empowerment program. The site equips citizens—especially first‑time voters—with practical guidance on the Constitution, election cycles, voter registration, leadership ethics, and ongoing civic participation ahead of the 2027 Kenyan elections.

The application is built with Vite, React, TypeScript, Tailwind CSS, and shadcn-ui. It ships with a motion-enhanced hero carousel, curated photo showcase, tabbed voting guide, leadership education blocks, and anchored navigation for quick section jumps.

## Key Features

- **Immersive hero slider** driven by Embla Carousel + Framer Motion, using high-resolution civic imagery layered with gradient overlays and CTAs that link to relevant sections.
- **Photo showcase gallery** highlighting grassroots forums, youth-led voter drives, and county partnerships with hover animations and bold typography.
- **Voting guide tabs** covering eligibility, registration, election-day flow, and the six elective positions per the Constitution of Kenya.
- **Leadership & integrity grid** outlining good governance traits, pitfalls that produce bad leaders, and patriotism reminders.
- **Responsive shadcn-ui component suite** (buttons, cards, tabs, drawer, etc.) themed with Kenya-inspired HSL tokens.
- **SEO-ready head tags** (Open Graph, Twitter, canonical links, theming) tailored to Siasa Poa/Chanuka messaging.

## Project Structure

```
src/
 ├── assets/              # Legacy project-specific assets (logo etc.)
 ├── components/
 │    ├── Hero.tsx        # Embla slider + layered overlays
 │    ├── PhotoShowcase.tsx
 │    ├── About.tsx
 │    ├── VotingGuide.tsx
 │    ├── Leadership.tsx
 │    ├── Footer.tsx, Header.tsx, NavLink.tsx
 │    └── ui/             # shadcn-ui primitives
 ├── pages/
 │    ├── Index.tsx       # Assembles landing sections
 │    └── NotFound.tsx
 ├── hooks/               # useIsMobile, useToast
 └── lib/utils.ts         # Tailwind `cn` helper
public/
 ├── SIASA POA_Logo.jpg   # Primary brand mark (also used as Apple icon & social preview)
 ├── favicon.svg          # IOOOT logomark for browser tabs
 └── *.jpg                # Hero + gallery photography
```

## Getting Started

```bash
# 1. Clone the repository
git clone <YOUR_GIT_URL>
cd SIASA-POA

# 2. Install dependencies
npm install

# 3. Start the local dev server
npm run dev

# 4. Build for production
npm run build

# 5. Preview production build locally
npm run preview
```

The project expects Node ≥ 18. If you use `bun`, a lockfile is provided but npm is the default workflow.

## Content & Asset Management

- **Hero + gallery imagery** live in `public/` and are referenced with absolute URLs (e.g., `/siasapoa_img.jpg`). Replace the files to refresh imagery without touching code.
- **Civic education copy** for sections such as About, VotingGuide, and Leadership is written in `src/components`. Update these files to tweak narratives or translate content.
- **Branding**: Header and Footer read the Chanuka/Siasa Poa logo via `/SIASA%20POA_Logo.jpg`. The favicon (`public/favicon.svg`) contains the “IOOOT” mark requested for browser tabs.
- **SEO metadata** is declared in the root `index.html` (title, description, canonical link, OG/Twitter tags). Update this file when campaign messaging or share imagery changes.

## Deployment

Standard Vite static output lives in `dist/`. You can deploy it to any static hosting provider (Netlify, Vercel, Cloudflare Pages, GitHub Pages, etc.) or serve it from an existing Chanuka infrastructure.

If you continue to use Lovable, open [the project workspace](https://lovable.dev/projects/45a36217-921f-4b1b-8fd9-3212f3d09650) and click **Share → Publish**.

## Scripts

| Script          | Purpose                                   |
|-----------------|-------------------------------------------|
| `npm run dev`   | Start Vite dev server with hot reload     |
| `npm run build` | Production build                          |
| `npm run preview` | Preview the production bundle locally |
| `npm run lint`  | Run ESLint (typescript-eslint + shadcn rules) |

## Tech Stack

- React 18 + TypeScript
- Vite + SWC
- Tailwind CSS + tailwindcss-animate
- shadcn-ui (Radix UI under the hood)
- Framer Motion + Embla Carousel
- TanStack Query (prepared for data fetching)
- Lucide icons

## Contributing

1. Create a feature branch.
2. Make your changes with tests/linting.
3. Submit a PR describing the civic education enhancements, assets, or SEO work you introduced.

## License

All civic education content, photography, and branding belong to Chanuka Association / Siasa Poa. Please confirm usage rights before re-distributing the assets or messaging elsewhere.*** End Patch
