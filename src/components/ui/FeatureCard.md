# FeatureCard Component

A comprehensive, production-ready feature card component with full TypeScript support, accessibility features, error handling, and performance optimizations.

## Features

### ✅ Core Features
- **Responsive Design**: Mobile-first approach with breakpoint-based styling
- **Dark Mode Support**: Automatic theme adaptation using CSS variables
- **Accessibility Features**: Full ARIA labels, keyboard navigation, screen reader support
- **Performance Optimizations**: Memoization, lazy loading, code splitting

### ✅ Advanced Features
- **Error Boundaries**: Graceful error handling with fallback UI
- **Loading States**: Skeleton loaders and loading indicators
- **Multiple Variants**: Default, Highlighted, Minimal, Gradient
- **Size Options**: Small, Medium, Large
- **Animation Support**: Framer Motion integration
- **Link Navigation**: Built-in routing support

## Props Interface

```typescript
interface FeatureCardProps {
  // Required Props
  title: string                    // Main title of the feature card
  description: string              // Description text for the feature
  icon: IconComponent             // Icon component (from lucide-react or custom)
  
  // Optional Props
  variant?: FeatureCardVariant     // 'default' | 'highlighted' | 'minimal' | 'gradient'
  size?: FeatureCardSize           // 'sm' | 'md' | 'lg'
  href?: string                   // Link URL for navigation
  buttonText?: string             // Text for action button
  onClick?: () => void             // Click handler function
  loading?: boolean               // Loading state indicator
  disabled?: boolean              // Disabled state
  className?: string              // Additional CSS classes
  'data-testid'?: string         // Test identifier for testing
  children?: React.ReactNode      // Additional content to render
  showBadge?: boolean             // Show badge indicator
  badgeText?: string              // Badge text content
  motionProps?: MotionProps       // Framer Motion animation props
  lazyLoad?: boolean              // Enable lazy loading for icon
}
```

## Usage Examples

### Basic Usage

```tsx
import { FeatureCard } from '@/components/ui/FeatureCard'
import { Zap } from 'lucide-react'

<FeatureCard
  title="Lightning Fast"
  description="Process applications in minutes"
  icon={Zap}
  buttonText="Learn More"
/>
```

### With Link

```tsx
<FeatureCard
  title="Get Started"
  description="Start your journey today"
  icon={Rocket}
  href="/dashboard"
  buttonText="Go to Dashboard"
  variant="highlighted"
/>
```

### With Animation

```tsx
<FeatureCard
  title="Animated Card"
  description="Smooth animations included"
  icon={Sparkles}
  motionProps={{
    initial: { opacity: 0, y: 20 },
    animate: { opacity: 1, y: 0 },
    whileHover: { scale: 1.05 },
  }}
/>
```

### With Loading State

```tsx
<FeatureCard
  title="Loading Feature"
  description="This will load soon"
  icon={Zap}
  loading={true}
  buttonText="Loading..."
/>
```

### With Badge

```tsx
<FeatureCard
  title="New Feature"
  description="Check out our latest addition"
  icon={Sparkles}
  showBadge={true}
  badgeText="New"
  variant="highlighted"
/>
```

## Design System Integration

### Design Tokens

The component uses design tokens for consistent styling:

- **Colors**: Primary, Secondary, Background, Foreground, Border
- **Spacing**: XS, SM, MD, LG, XL
- **Typography**: Font families (Sans, Display, Mono) and sizes
- **Breakpoints**: SM (640px), MD (768px), LG (1024px), XL (1280px)
- **Transitions**: Default, Fast, Slow timing functions

### Atomic Design Principles

- **Atoms**: Icons, Buttons, Badges
- **Molecules**: Icon + Title + Description
- **Organisms**: Complete FeatureCard with all elements

## Accessibility

### ARIA Labels
- `aria-label` on card element
- `aria-busy` during loading
- `aria-disabled` when disabled
- `aria-hidden` on decorative icons

### Keyboard Navigation
- Enter key support
- Space key support
- Tab navigation
- Focus indicators

### Screen Reader Support
- Semantic HTML (`<article>`)
- Descriptive labels
- Status announcements

## Performance Optimizations

1. **Memoization**: Component wrapped with `React.memo()`
2. **Lazy Loading**: Optional icon lazy loading
3. **Code Splitting**: Dynamic imports for heavy dependencies
4. **Memoized Styles**: Variant and size styles are memoized
5. **Callback Optimization**: Event handlers use `useCallback`

## Error Handling

- Error boundaries with fallback UI
- Error logging (ready for Sentry integration)
- Graceful degradation
- Reset functionality

## Testing

Comprehensive test suite includes:
- Rendering tests
- Variant tests
- Size tests
- Loading state tests
- Disabled state tests
- Interaction tests
- Accessibility tests
- Edge case tests

Run tests:
```bash
npm test FeatureCard.test.tsx
```

## Storybook

View all variants and states in Storybook:

```bash
npm run storybook
```

Stories include:
- All variants (Default, Highlighted, Minimal, Gradient)
- All sizes (Small, Medium, Large)
- Interactive states (Normal, Loading, Disabled)
- With animations
- With badges
- With children content

## Requirements Checklist

- ✅ Mobile-first responsive design
- ✅ Accessibility (ARIA labels, keyboard navigation)
- ✅ Error boundaries and loading states
- ✅ Unit tests with Jest and React Testing Library
- ✅ Storybook stories for all variants
- ✅ Performance optimizations (memoization, lazy loading)
- ✅ Design system integration
- ✅ TypeScript interfaces
- ✅ JSDoc comments
- ✅ Hover/focus states

## Browser Support

- Chrome (latest)
- Firefox (latest)
- Safari (latest)
- Edge (latest)
- Mobile browsers (iOS Safari, Chrome Mobile)

## Dependencies

- React 18+
- Framer Motion (for animations)
- React Error Boundary
- Lucide React (for icons)
- Tailwind CSS (for styling)
- Next.js (for routing)

## License

MIT

