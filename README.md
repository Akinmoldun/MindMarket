# MindMarket

I built **MindMarket**, a multi-page marketing and research insights web application featuring an animated home page timeline, interactive Rive animations, Lenis smooth scrolling, an articles index with filtering, an interactive study cost estimator, a contact page, the Customer-Led Strategy hub, and dedicated service, methodology, sector, and regional network pages.

## Tech Stack

| Layer | Technology |
| --- | --- |
| UI Framework | React 19 |
| Language | TypeScript 5.9 |
| Build Tool | Vite 7 |
| Styling | Tailwind CSS v4 |
| Motion | Framer Motion |
| Vector Animations | `@rive-app/canvas` (local WASM runtime) |
| Smooth Scrolling | Lenis |
| Icons | Lucide React & inline SVG icons |

## Key Features & Architecture

- **Route-based code splitting**: Pages are lazy-loaded via `React.lazy` and Vite manual chunks separate `react`, `motion`, `rive`, and `lenis` bundles for faster initial load times.
- **History API routing**: Lightweight client-side navigation intercepts internal links, scrolls smoothly to the top on route changes, and syncs page titles and meta descriptions per route.
- **Local assets**: All fonts, images, brand logos, videos, SVGs, and Rive animations (including the WASM runtime) are served locally from `public/assets/`.
- **Structured page data**: Inner routes (services, methodology, sectors, articles, Customer-Led Strategy hub, regional network, pricing, and legal pages) are stored as structured JSON files under `public/content/` and rendered recursively through `ContentRenderer`.
- **Interactive components**:
  - Preloader curtain animation (respects `prefers-reduced-motion` and smaller viewports)
  - Desktop dropdown navigation with cursor-tracking Rive quote button and mobile drawer menu with accordions
  - Scroll-driven parallax, progress variables, SVG path drawing on the home timeline, and manifesto word-by-word opacity reveal
  - Horizontal marquee brand rails and card carousels
  - Articles index with type filter controls and Escape/outside-click dismissal
  - Interactive Study Cost Estimator on `/pricing` with live range calculation
  - Team member detail modals on `/about-us` and client-side contact form on `/contact-us`
  - Customer-Led Strategy hub dialogs and step tracker
- **Prefetching**: An inline script in `index.html` starts fetching the active route's JSON payload while the HTML is still parsing.

## Quick Start

```bash
# Install dependencies
npm install

# Start the development server (http://localhost:3000)
npm run dev

# Run TypeScript type checking
npm run typecheck

# Build for production
npm run build

# Preview the production build locally
npm run preview
```

### Environment Variables

Host allowlisting for Vite dev/preview servers is controlled via environment variables (`VITE_ALLOWED_HOSTS` or `__VITE_ADDITIONAL_SERVER_ALLOWED_HOSTS`, comma-separated). No environment variables are required for local development.

## Project Structure

```text
.
├── index.html
├── LICENSE
├── package.json
├── README.md
├── tsconfig.json
├── vite.config.ts
├── public/
│   ├── assets/
│   │   ├── brands/
│   │   ├── customer-led-strategy/
│   │   ├── fonts/
│   │   ├── hero/
│   │   ├── hero-deluxe/
│   │   ├── images/
│   │   ├── media/
│   │   ├── pricing/
│   │   ├── rive/
│   │   ├── team/
│   │   └── timeline/
│   └── content/
│       ├── index.json
│       ├── about-us.json
│       ├── articles.json
│       ├── articles/
│       ├── contact-us.json
│       ├── customer-led-strategy.json
│       ├── customer-led-strategy/
│       ├── methodology.json
│       ├── methodology/
│       ├── moderation.json
│       ├── network.json
│       ├── network/
│       ├── participant-recruitment.json
│       ├── pricing.json
│       ├── privacy-policy.json
│       ├── sectors.json
│       ├── sectors/
│       ├── services.json
│       └── synthetic-users-real-people.json
└── src/
    ├── App.tsx
    ├── main.tsx
    ├── components/
    │   ├── ContactForm.tsx
    │   ├── ContentRenderer.tsx
    │   ├── Icons.tsx
    │   ├── Preloader.tsx
    │   ├── RiveArt.tsx
    │   └── TeamMemberModal.tsx
    ├── data/
    │   ├── homeNodes.json
    │   └── icons.json
    ├── hooks/
    │   ├── useLenis.ts
    │   ├── useMenuInteractions.ts
    │   ├── useScrollEffects.ts
    │   └── useSiteComponents.ts
    ├── lib/
    │   ├── rive.ts
    │   └── router.ts
    ├── pages/
    │   ├── ContentPage.tsx
    │   └── HomePage.tsx
    ├── styles/
    │   ├── index.css
    │   ├── missing-pages.css
    │   └── site.css
    └── types/
        └── jsx.d.ts
```

## Author

**Akinmoladun** — [https://github.com/Akinmoldun/](https://github.com/Akinmoldun/)

## License

This project is licensed under the MIT License — see [./LICENSE](./LICENSE) for details.
