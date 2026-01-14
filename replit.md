# لينك (Link) - Saudi Women's Services Marketplace

## Overview

لينك (Link) is a mobile-first Progressive Web Application (PWA) designed as a women-only services marketplace for Saudi Arabia. The platform connects female clients with female service providers across categories like beauty, hair, nails, skincare, and bridal services. The app features Arabic RTL (right-to-left) interface, booking management, real-time chat, and integrated payment processing via Stripe.

## User Preferences

Preferred communication style: Simple, everyday language.

## System Architecture

### Frontend Architecture
- **Framework**: React with TypeScript, using Vite as the build tool
- **Routing**: Wouter for lightweight client-side routing
- **State Management**: TanStack React Query for server state and caching
- **UI Components**: shadcn/ui component library with Radix UI primitives
- **Styling**: Tailwind CSS with custom theme using pink/rose color palette (#E8B4B8 primary)
- **Maps**: Leaflet for location-based provider discovery
- **PWA**: Service worker for offline support with manifest.json for installability

### Backend Architecture
- **Runtime**: Node.js with Express.js
- **Language**: TypeScript with ESM modules
- **API Design**: RESTful endpoints under `/api/` prefix
- **WebSocket**: Native `ws` library for real-time chat functionality
- **Session Management**: Custom in-memory session storage with Bearer token authentication

### Database Layer
- **ORM**: Drizzle ORM with PostgreSQL dialect
- **Schema Location**: `shared/schema.ts` contains all table definitions
- **Key Tables**: users, providers, services, bookings, reviews, favorites, conversations, messages
- **Admin Tables**: admins, adminActivityLog, adminNotifications, reports, categories, commissions
- **Migrations**: Drizzle Kit for schema migrations (`drizzle-kit push`)

### Authentication System
- **Password Hashing**: bcryptjs for secure password storage
- **Session Tokens**: Simple random string tokens stored in Map
- **Dual Auth Systems**: Separate auth for clients/providers and admin panel
- **Role-Based Access**: user roles (client/provider) and admin roles (super_admin/financial/support/reviewer)

### Payment Integration
- **Provider**: Stripe with Replit connector integration
- **Features**: Subscription billing for providers, checkout sessions for bookings
- **Webhook Handling**: Stripe webhook processing with signature verification
- **Storage**: stripe-replit-sync for Stripe data synchronization

### Project Structure
```
├── client/           # React frontend
│   ├── src/
│   │   ├── components/   # Reusable UI components
│   │   ├── contexts/     # React contexts (AuthContext)
│   │   ├── hooks/        # Custom hooks
│   │   ├── lib/          # API client, utilities
│   │   └── pages/        # Route components
│   └── public/       # Static assets, PWA files
├── server/           # Express backend
│   ├── routes.ts     # Main API routes
│   ├── adminRoutes.ts # Admin panel routes
│   ├── storage.ts    # Database operations
│   └── db.ts         # Database connection
├── shared/           # Shared code between client/server
│   └── schema.ts     # Drizzle schema definitions
└── migrations/       # Database migrations
```

### Build System
- **Development**: Vite dev server with HMR on port 5000
- **Production**: esbuild bundles server, Vite builds client
- **Output**: `dist/` directory with `index.cjs` (server) and `public/` (client)

## External Dependencies

### Database
- **PostgreSQL**: Primary database via `DATABASE_URL` environment variable
- **Connection**: pg Pool with Drizzle ORM wrapper

### Payment Processing
- **Stripe**: Payment processing via Replit connector
- **Environment Detection**: Auto-selects development/production Stripe keys based on `REPLIT_DEPLOYMENT`
- **Webhook URL**: Auto-configured based on `REPLIT_DOMAINS`

### Third-Party Services
- **Google Fonts**: Tajawal Arabic font family
- **Leaflet**: OpenStreetMap tiles for location services
- **Flag CDN**: Country flag images for phone input

### Replit-Specific Integrations
- **Replit Connectors**: Stripe credentials via connector API
- **Vite Plugins**: cartographer, dev-banner, runtime-error-modal for development
- **Meta Images Plugin**: Auto-updates OpenGraph images with Replit deployment URL

### Environment Variables Required
- `DATABASE_URL`: PostgreSQL connection string
- `REPLIT_DOMAINS`: Auto-provided by Replit for webhook configuration
- `REPL_IDENTITY` or `WEB_REPL_RENEWAL`: Token for Stripe connector authentication