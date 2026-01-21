# Design Tokens

This project uses a centralized design token system to ensure consistency across all components and styles.

## Source of Truth

**[lib/tokens.ts](../lib/tokens.ts)** - The single source of truth for all design decisions.

## Available Tokens

### Colors
- **Primary**: Blue color scale (50-900)
- **Neutral**: Gray color scale (50-900)
- **Semantic**: Success, Error, Warning, Info
- **Base**: White, Black, Background, Surface, Border

### Typography
- **Font Families**: Sans, Mono
- **Font Sizes**: xs → 5xl (12px - 36px)
- **Font Weights**: Normal, Medium, Semibold, Bold
- **Line Heights**: Tight, Normal, Relaxed

### Spacing
Scale from 0-24 (0px - 96px) following 4px increments

### Border Radius
From none to full (0px - 9999px)

### Shadows
6 levels: xs, sm, base, md, lg, xl

### Z-Index
Standardized layers for overlays, modals, tooltips, etc.

## Usage

### In TypeScript/React Components
\`\`\`typescript
import { tokens } from './lib/tokens';

const MyComponent = () => (
  <div style={{ 
    padding: tokens.spacing[4],
    borderRadius: tokens.borderRadius.md,
    color: tokens.colors.primary[600]
  }}>
    Content
  </div>
);
\`\`\`

### In CSS
\`\`\`css
.my-class {
  padding: var(--spacing-4);
  border-radius: var(--radius-md);
  color: var(--color-primary-600);
  box-shadow: var(--shadow-sm);
}
\`\`\`

## CSS Variables Reference

All tokens are exposed as CSS custom properties in [styles.css](../styles.css):

- Colors: `--color-primary-600`, `--color-success-500`, etc.
- Spacing: `--spacing-1`, `--spacing-2`, etc.
- Typography: `--font-size-base`, `--font-weight-semibold`, etc.
- Radius: `--radius-sm`, `--radius-md`, etc.
- Shadows: `--shadow-xs`, `--shadow-base`, etc.
- Z-index: `--z-modal`, `--z-tooltip`, etc.

## Adding New Tokens

1. Add to [lib/tokens.ts](../lib/tokens.ts)
2. Update CSS variables in [styles.css](../styles.css)
3. Document the new token here
4. Update any affected components
