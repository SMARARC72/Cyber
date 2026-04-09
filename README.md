# ParkerJoe V3 - EDGE/Cyberpunk

A cutting-edge, boundary-pushing luxury boys clothing brand website with a tech-forward, cyberpunk aesthetic.

## Design Philosophy

- **Color Palette**: Void Black, Electric Cyan, Magenta, Neon Green
- **Typography**: Bebas Neue + Space Grotesk + JetBrains Mono
- **Aesthetic**: Cyberpunk, glitch effects, terminal UI, tech-forward

## Features

- Glitch effects and RGB split animations
- Terminal/command-line UI aesthetic
- HashRouter for static hosting compatibility
- GSAP scroll animations with ScrollTrigger
- Custom cursor (disabled for stability)
- Multi-page SPA with 8 pages:
  - Home
  - Shop
  - Product Detail
  - Style Lab
  - Posse (Loyalty)
  - Our Story
  - Gift Guide
  - Stores

## Tech Stack

- React 19 + TypeScript
- Vite (build tool)
- Tailwind CSS (styling)
- GSAP + ScrollTrigger (animations)
- React Router DOM (HashRouter)
- Lucide React (icons)
- shadcn/ui components

## Getting Started

```bash
# Install dependencies
npm install

# Install shadcn/ui components (required)
npx shadcn add button card badge separator scroll-area

# Start development server
npm run dev

# Build for production
npm run build
```

### Note on Slim Package

This is a slimmed-down package that excludes the `components/` and `lib/` folders 
(which contain shadcn/ui components). After running `npm install`, you need to 
install the required shadcn components as shown above.

## Deployment

### Vercel
1. Connect your GitHub repo to Vercel
2. Framework preset: Vite
3. Build command: `npm run build`
4. Output directory: `dist`

The `vercel.json` and `_redirects` files are already configured for SPA routing.

### Netlify
The `_redirects` file in the `public` folder handles SPA routing.

### GitHub Pages
1. Update `vite.config.ts` base: `/repo-name/`
2. Build: `npm run build`
3. Deploy `dist` folder

## Project Structure

```
src/
├── sections/        # Page sections (Hero, Collections, etc.)
├── pages/           # Full page components
├── components/      # Reusable UI components
├── context/         # React context (Cart, etc.)
├── hooks/           # Custom React hooks
├── lib/             # Utility functions
├── App.tsx         # Main app with routing
├── main.tsx        # Entry point
└── index.css       # Global styles
```

## Important Notes

- Uses **HashRouter** instead of BrowserRouter for static hosting compatibility
- ScrollTrigger instances are cleaned up on route changes
- Custom cursor is disabled for better stability
- Glitch effects use CSS animations for performance

## License

MIT
