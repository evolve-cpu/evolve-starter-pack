# Evolve Boilerplate

A starter template for Evolve projects with React, TypeScript, Tailwind CSS, and GSAP.

## Getting Started

This boilerplate includes pre-configured brand themes, color schemes, and design system tokens.

**To start building your project:**

1. View the demo page to see all available brand themes and color schemes
2. Familiarize yourself with the design system (colors, fonts, shadows, animations)
3. Remove the demo content from `src/pages/Index.tsx` 
4. Start building your Evolve project using the established design tokens

## Design System

The project includes:

- **Fonts**: Bricolage Grotesque (primary), Montserrat (secondary)
- **Color Palette**: Complete Evolve brand colors (lavender-indigo, bright-turquoise, heliotrope, flame, etc.)
- **Shadows**: Custom shadow system for buttons, cards, and effects
- **Animations**: GSAP integration with custom Tailwind animations
- **Components**: Pre-styled shadcn/ui components

## Technologies

- **React** 18
- **TypeScript**
- **Tailwind CSS** with custom Evolve configuration
- **GSAP** for animations
- **Vite** for fast development
- **shadcn/ui** component library

## Development

```sh
# Install dependencies
npm i

# Start development server
npm run dev
```

## Project Structure

```
src/
  ├── pages/
  │   └── Index.tsx          # Main demo page (remove this content to start)
  ├── components/
  │   └── ui/                # shadcn/ui components
  ├── index.css              # Design system tokens
  └── tailwind.config.ts     # Complete Evolve theme configuration
```

## Using the Design System

All design tokens are defined in `src/index.css` and `tailwind.config.ts`. 

**Example usage:**
```tsx
// Use Evolve colors
<div className="bg-evolve-lavender-indigo">

// Use custom shadows
<button className="shadow-button-popped">

// Use brand fonts
<h1 className="font-bricolage">
```

## Next Steps

1. Remove the demo content from `src/pages/Index.tsx`
2. Build your Evolve project using the design system
3. Reference the original demo page for available themes and components

---

Created by Arnab for helping to develop new Evolve projects.
