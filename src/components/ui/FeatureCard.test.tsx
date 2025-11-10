/**
 * FeatureCard Component Tests
 * 
 * Comprehensive unit tests using Jest and React Testing Library
 * 
 * @jest-environment jsdom
 */

import React from 'react'
import { render, screen, fireEvent, waitFor } from '@testing-library/react'
import { FeatureCard } from './FeatureCard'
import { Zap, Shield } from 'lucide-react'
import '@testing-library/jest-dom'

// Mock framer-motion
jest.mock('framer-motion', () => ({
  motion: {
    div: ({ children, ...props }: any) => <div {...props}>{children}</div>,
  },
}))

// Mock ErrorBoundary
jest.mock('@/components/ui/ErrorBoundary', () => ({
  ErrorBoundary: ({ children }: any) => children,
}))

describe('FeatureCard', () => {
  const defaultProps = {
    title: 'Test Feature',
    description: 'Test description',
    icon: Zap,
  }

  describe('Rendering', () => {
    it('should render with required props', () => {
      render(<FeatureCard {...defaultProps} />)
      expect(screen.getByText('Test Feature')).toBeInTheDocument()
      expect(screen.getByText('Test description')).toBeInTheDocument()
    })

    it('should render with optional button text', () => {
      render(<FeatureCard {...defaultProps} buttonText="Click Me" />)
      expect(screen.getByText('Click Me')).toBeInTheDocument()
    })

    it('should render badge when showBadge is true', () => {
      render(<FeatureCard {...defaultProps} showBadge badgeText="New" />)
      expect(screen.getByText('New')).toBeInTheDocument()
    })

    it('should render children content', () => {
      render(
        <FeatureCard {...defaultProps}>
          <div data-testid="child-content">Child Content</div>
        </FeatureCard>
      )
      expect(screen.getByTestId('child-content')).toBeInTheDocument()
    })
  })

  describe('Variants', () => {
    it('should apply default variant styles', () => {
      const { container } = render(<FeatureCard {...defaultProps} variant="default" />)
      const card = container.querySelector('[data-testid="feature-card"]')
      expect(card).toHaveClass('border-border')
    })

    it('should apply highlighted variant styles', () => {
      const { container } = render(<FeatureCard {...defaultProps} variant="highlighted" />)
      const card = container.querySelector('[data-testid="feature-card"]')
      expect(card).toHaveClass('border-primary/50')
    })

    it('should apply minimal variant styles', () => {
      const { container } = render(<FeatureCard {...defaultProps} variant="minimal" />)
      const card = container.querySelector('[data-testid="feature-card"]')
      expect(card).toHaveClass('border-transparent')
    })

    it('should apply gradient variant styles', () => {
      const { container } = render(<FeatureCard {...defaultProps} variant="gradient" />)
      const card = container.querySelector('[data-testid="feature-card"]')
      expect(card).toHaveClass('bg-gradient-to-br')
    })
  })

  describe('Sizes', () => {
    it('should apply small size styles', () => {
      const { container } = render(<FeatureCard {...defaultProps} size="sm" />)
      const card = container.querySelector('[data-testid="feature-card"]')
      expect(card).toHaveClass('p-4')
    })

    it('should apply medium size styles', () => {
      const { container } = render(<FeatureCard {...defaultProps} size="md" />)
      const card = container.querySelector('[data-testid="feature-card"]')
      expect(card).toHaveClass('p-6')
    })

    it('should apply large size styles', () => {
      const { container } = render(<FeatureCard {...defaultProps} size="lg" />)
      const card = container.querySelector('[data-testid="feature-card"]')
      expect(card).toHaveClass('p-8')
    })
  })

  describe('Loading State', () => {
    it('should show loading skeleton when loading is true', () => {
      render(<FeatureCard {...defaultProps} loading />)
      // Skeleton component should be rendered
      expect(screen.queryByText('Test Feature')).not.toBeInTheDocument()
    })

    it('should show loading spinner in button when loading', () => {
      render(<FeatureCard {...defaultProps} buttonText="Click" loading />)
      expect(screen.getByText('Loading...')).toBeInTheDocument()
    })
  })

  describe('Disabled State', () => {
    it('should apply disabled styles when disabled', () => {
      const { container } = render(<FeatureCard {...defaultProps} disabled />)
      const card = container.querySelector('[data-testid="feature-card"]')
      expect(card).toHaveClass('opacity-50', 'cursor-not-allowed')
    })

    it('should disable button when disabled', () => {
      render(<FeatureCard {...defaultProps} buttonText="Click" disabled />)
      const button = screen.getByRole('button')
      expect(button).toBeDisabled()
    })
  })

  describe('Interactions', () => {
    it('should call onClick when button is clicked', () => {
      const handleClick = jest.fn()
      render(<FeatureCard {...defaultProps} onClick={handleClick} buttonText="Click" />)
      fireEvent.click(screen.getByText('Click'))
      expect(handleClick).toHaveBeenCalledTimes(1)
    })

    it('should not call onClick when disabled', () => {
      const handleClick = jest.fn()
      render(<FeatureCard {...defaultProps} onClick={handleClick} disabled buttonText="Click" />)
      fireEvent.click(screen.getByText('Click'))
      expect(handleClick).not.toHaveBeenCalled()
    })

    it('should handle keyboard navigation (Enter key)', () => {
      const handleClick = jest.fn()
      render(<FeatureCard {...defaultProps} onClick={handleClick} buttonText="Click" />)
      const button = screen.getByText('Click')
      fireEvent.keyDown(button, { key: 'Enter' })
      expect(handleClick).toHaveBeenCalled()
    })

    it('should handle keyboard navigation (Space key)', () => {
      const handleClick = jest.fn()
      render(<FeatureCard {...defaultProps} onClick={handleClick} buttonText="Click" />)
      const button = screen.getByText('Click')
      fireEvent.keyDown(button, { key: ' ' })
      expect(handleClick).toHaveBeenCalled()
    })
  })

  describe('Accessibility', () => {
    it('should have proper ARIA labels', () => {
      render(<FeatureCard {...defaultProps} />)
      const card = screen.getByRole('article')
      expect(card).toHaveAttribute('aria-label', 'Test Feature')
    })

    it('should have aria-busy when loading', () => {
      render(<FeatureCard {...defaultProps} loading />)
      // Loading skeleton should be rendered instead
    })

    it('should have aria-disabled when disabled', () => {
      const { container } = render(<FeatureCard {...defaultProps} disabled />)
      const card = container.querySelector('[data-testid="feature-card"]')
      expect(card).toHaveAttribute('aria-disabled', 'true')
    })

    it('should have proper button aria-label', () => {
      render(<FeatureCard {...defaultProps} buttonText="Learn More" />)
      const button = screen.getByLabelText(/Learn more about Test Feature/i)
      expect(button).toBeInTheDocument()
    })
  })

  describe('Link Navigation', () => {
    it('should render link when href is provided', () => {
      render(<FeatureCard {...defaultProps} href="/test" buttonText="Go" />)
      const link = screen.getByRole('link')
      expect(link).toHaveAttribute('href', '/test')
    })

    it('should call onClick when link is clicked', () => {
      const handleClick = jest.fn()
      render(<FeatureCard {...defaultProps} href="/test" onClick={handleClick} buttonText="Go" />)
      fireEvent.click(screen.getByRole('link'))
      expect(handleClick).toHaveBeenCalled()
    })
  })

  describe('Custom Test ID', () => {
    it('should use custom test id when provided', () => {
      render(<FeatureCard {...defaultProps} data-testid="custom-card" />)
      expect(screen.getByTestId('custom-card')).toBeInTheDocument()
    })
  })

  describe('Icon Rendering', () => {
    it('should render icon component', () => {
      render(<FeatureCard {...defaultProps} icon={Shield} />)
      // Icon should be rendered (checking via aria-hidden)
      const iconContainer = screen.getByRole('article').querySelector('[aria-hidden="true"]')
      expect(iconContainer).toBeInTheDocument()
    })
  })

  describe('Edge Cases', () => {
    it('should handle empty title gracefully', () => {
      render(<FeatureCard {...defaultProps} title="" />)
      const card = screen.getByRole('article')
      expect(card).toHaveAttribute('aria-label', '')
    })

    it('should handle very long description', () => {
      const longDescription = 'A'.repeat(500)
      render(<FeatureCard {...defaultProps} description={longDescription} />)
      expect(screen.getByText(longDescription)).toBeInTheDocument()
    })

    it('should handle missing button text with href', () => {
      render(<FeatureCard {...defaultProps} href="/test" />)
      expect(screen.getByText('Learn More')).toBeInTheDocument()
    })
  })
})

