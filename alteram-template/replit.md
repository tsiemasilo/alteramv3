# Alteram Template

## Overview
A modern React + TypeScript website template with beautiful design system, animations, and pre-built UI components. This template is ready to be customized for any business website.

## Tech Stack
- **Framework**: React 18 with TypeScript
- **Build Tool**: Vite
- **Styling**: Tailwind CSS with custom design system
- **UI Components**: Radix UI primitives with shadcn/ui styling
- **Animations**: Framer Motion
- **Routing**: React Router DOM
- **State Management**: TanStack React Query
- **Form Handling**: React Hook Form with Zod validation
- **Icons**: Lucide React, Heroicons, React Icons

## Project Structure
```
src/
├── components/
│   ├── ui/          # Reusable UI components (buttons, cards, forms, etc.)
│   └── ...          # Custom components
├── hooks/           # Custom React hooks
├── lib/             # Utility functions
├── pages/           # Page components
└── assets/          # Static assets (images, etc.)
```

## Design System
The design system is defined in `src/index.css` with CSS custom properties:

### Colors (HSL format)
- `--primary`: Main brand color (blue)
- `--secondary`: Secondary color
- `--background`: Background color
- `--foreground`: Text color
- `--muted`: Muted elements
- `--accent`: Accent color
- `--border`: Border color

### Typography
- **Display Font**: Playfair Display (headings)
- **Body Font**: Inter (body text)

### Animations
Pre-built CSS animations available:
- `animate-fade-up`, `animate-fade-in`
- `animate-slide-left`, `animate-slide-right`
- `animate-scale-in`, `animate-float`
- `animate-gradient-wave`, `animate-bounce-subtle`
- `shimmer-effect`, `hover-lift`, `hover-scale`

### Gradient Classes
- `bg-gradient-moving`: Animated brand gradient
- `bg-gradient-moving-dark`: Dark animated gradient
- `bg-gradient-moving-light`: Light animated gradient
- `gradient-text`: Gradient text effect

## Getting Started

1. Install dependencies:
```bash
npm install
```

2. Start development server:
```bash
npm run dev
```

3. Build for production:
```bash
npm run build
```

## Customization Guide

### Changing Brand Colors
Edit the CSS custom properties in `src/index.css`:
```css
:root {
  --primary: 220 90% 45%;  /* Change this HSL value */
}
```

### Adding New Pages
1. Create a new page component in `src/pages/`
2. Add route in `src/App.tsx`

### Using UI Components
Import from `@/components/ui/`:
```tsx
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
```

## Development Notes
- The server runs on port 5000
- Hot Module Replacement (HMR) is enabled
- TypeScript strict mode is relaxed for easier development
