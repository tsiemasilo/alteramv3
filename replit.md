# Alteram Solutions Website

## Overview

A modern React + TypeScript website for Alteram Solutions, an ICT services company. This is a frontend-only single-page application (SPA) built with Vite, featuring a comprehensive design system, pre-built UI components, and smooth animations. The website showcases Alteram's ICT consulting, managed services, omni-channel CRM solutions, and data management & analytics offerings.

## Pages (6 total)
1. **Home** - Hero section with "Your vision DELIVERED" tagline, core values, why choose Alteram
2. **About** - Company overview, mission & vision, what sets Alteram apart
3. **Services** - ICT Consulting, Managed Services, Omni-Channel CRM, Data Analytics, Cloud Solutions, SAP Services
4. **Solutions** - End-to-end ICT solutions, technology integration, digital transformation
5. **Clients** - Industries served (Government, Logistics, Enterprise, Private Sector), testimonials
6. **Contact** - Contact form, company information, book appointment CTA

## User Preferences

Preferred communication style: Simple, everyday language.

## System Architecture

### Frontend Framework
- **React 18 with TypeScript**: Provides type safety and modern React features
- **Vite**: Fast build tool with hot module replacement, configured for Replit environment
- **Single-Page Application**: Uses React Router DOM for client-side routing

### Styling System
- **Tailwind CSS**: Utility-first CSS framework with custom configuration
- **CSS Custom Properties**: Design tokens defined in HSL format in `src/index.css`
- **Typography**: Playfair Display for headings, Inter for body text (loaded via Google Fonts)

### Component Architecture
- **shadcn/ui Pattern**: UI components built on Radix UI primitives with Tailwind styling
- **Component Location**: Reusable UI components in `src/components/ui/`, page-specific components in `src/components/`
- **Shared Components**: Navigation.tsx (header), Footer.tsx (footer) - included on all pages
- **Path Aliases**: `@/` maps to `src/` for clean imports

### State Management
- **TanStack React Query**: For server state management and data fetching
- **React Hook Form + Zod**: Form handling with schema validation

### Animation
- **Framer Motion**: Page transitions and interactive animations
- **CSS Animations**: Pre-built keyframe animations in the design system

### Project Structure
```
alteram-template/
└── src/
    ├── components/ui/    # Reusable UI primitives (buttons, cards, forms, etc.)
    ├── components/       # App-specific components (Navigation, Footer, ScrollToTop)
    ├── hooks/            # Custom React hooks (use-toast, use-mobile)
    ├── lib/              # Utility functions (cn for className merging)
    ├── pages/            # Page components (Home, About, Services, Solutions, Clients, Contact, NotFound)
    └── assets/           # Static assets
```

### Design System Colors (HSL)
All colors are CSS custom properties defined in `src/index.css`:
- `--primary`: Main brand color (blue at 220° hue)
- `--secondary`, `--muted`, `--accent`: Supporting colors
- `--background`, `--foreground`: Base colors
- Dark mode support via `.dark` class

## External Dependencies

### UI Component Libraries
- **Radix UI**: Headless accessible components (dialog, dropdown, tabs, etc.)
- **Lucide React**: Icon library
- **Heroicons**: Additional icon set

### Third-Party Services
- **Google Fonts**: Playfair Display and Inter fonts loaded via CDN

### Key NPM Packages
- `framer-motion`: Animation library
- `embla-carousel-react`: Carousel component
- `react-day-picker`: Date picker
- `sonner`: Toast notifications
- `vaul`: Drawer component
- `cmdk`: Command palette
- `recharts`: Charting library (via chart component)

### Development Tools
- **ESLint**: Code linting with TypeScript and React plugins
- **PostCSS + Autoprefixer**: CSS processing

## Recent Changes
- December 11, 2025: Created complete 6-page Alteram Solutions website with Navigation and Footer components