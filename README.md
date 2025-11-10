# Risenova JP Corporate Website

Enterprise-grade Next.js 14+ website featuring premium dark theme design, multi-language support, and seamless integration with visa automation, data scraping, and AI verification systems.

## Features

- **Modern Dark Theme**: Professional Grok-inspired dark theme with full black background
- **Multi-language Support**: English, Japanese, Bengali with next-intl routing
- **Premium UI Components**: Custom-built components with animations
- **API Integration**: Full integration with Projects 1-3 backend APIs
- **React Query**: Data fetching with caching and error handling
- **Form Handling**: React Hook Form with Zod validation
- **Performance Optimized**: Next.js 14 App Router, optimized images
- **Responsive Design**: Mobile-first approach

## Getting Started

### Prerequisites

- Node.js 20+
- npm 10+ or yarn/pnpm

### Installation

```bash
# Install dependencies
npm install

# Set up environment variables
cp .env.example .env.local
# Edit .env.local with your configuration

# Run development server
npm run dev
```

Access the site at:
- English: http://localhost:3000/en
- Japanese: http://localhost:3000/ja
- Bengali: http://localhost:3000/bn

## Project Structure

```
src/
├── app/
│   ├── [locale]/              # Multi-language routes
│   │   ├── layout.tsx         # Root layout with providers
│   │   ├── page.tsx           # Homepage
│   │   ├── services/          # Service pages
│   │   ├── about/             # About page
│   │   └── contact/           # Contact page
│   ├── api/                   # API routes
│   └── globals.css            # Global styles
├── components/
│   ├── ui/                    # Base UI components
│   ├── sections/              # Page sections
│   └── layout/                # Layout components
├── lib/
│   ├── api/                   # API client & services
│   ├── hooks/                 # React Query hooks
│   └── schemas/               # Zod validation schemas
├── i18n/                      # i18n configuration
└── messages/                  # Translation files
```

## API Integration

The website integrates with three backend services:

### Project 1: Visa Automation
- Document upload and processing
- Template generation
- Status tracking

### Project 2: Data Scraping
- Scraping job management
- Status monitoring
- Results retrieval

### Project 3: AI Verification
- Document verification
- QR code generation/scanning
- AI predictions

## Internationalization

The site supports three languages:
- **English** (en) - Default
- **Japanese** (ja)
- **Bengali** (bn)

All routes are prefixed with locale: `/en/`, `/ja/`, `/bn/`

## Development

```bash
# Development
npm run dev

# Build
npm run build

# Production
npm start

# Type checking
npm run type-check

# Linting
npm run lint

# Formatting
npm run format
```

## Environment Variables

```env
NEXT_PUBLIC_APP_URL=http://localhost:3000
NEXT_PUBLIC_API_URL=http://localhost:8000
```

## License

Proprietary - Risenova Japan HR
