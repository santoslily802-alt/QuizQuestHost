# Quiz de Perfumes Naipers Club

## Overview

This is an interactive quiz application for Naipers Club, designed to qualify potential customers for imported perfume products and identify sales opportunities. The application features a step-by-step questionnaire with a premium aesthetic aligned with luxury perfume branding, followed by an administrative dashboard for tracking user responses and analytics.

The system consists of a React-based frontend with Vite, an Express backend API, and uses Drizzle ORM for database operations. The quiz guides users through multiple questions about their perfume purchasing habits and business interest, while administrators can view detailed analytics about user engagement and responses.

## User Preferences

Preferred communication style: Simple, everyday language.

## System Architecture

### Frontend Architecture

**Framework & Build Tool**
- React with TypeScript for type-safe component development
- Vite as the build tool and development server for fast hot module replacement
- Wouter for client-side routing (lightweight alternative to React Router)

**UI Component Strategy**
- shadcn/ui component library with Radix UI primitives for accessible, headless components
- Tailwind CSS with custom design tokens for styling (New York style variant)
- Framer Motion for animations and page transitions
- CSS variables for theming with light/dark mode support

**State Management**
- TanStack Query (React Query) for server state management and API data fetching
- Local component state (useState) for UI interactions and form data
- No global client state management - relies on server state and URL-based state

**Form Handling**
- React Hook Form with Zod validation for type-safe form schemas
- Custom question components with single-select and multi-select support
- Progress tracking across quiz steps with session persistence

### Backend Architecture

**Server Framework**
- Express.js as the HTTP server with TypeScript
- RESTful API design pattern for all endpoints
- Custom middleware for request logging and JSON parsing

**API Structure**
```
/api/questions - CRUD operations for quiz questions
/api/sessions - Session management (create, update, complete)
/api/responses - Individual answer recording
/api/analytics/overview - Aggregated analytics data
```

**Storage Strategy**
- Interface-based storage abstraction (IStorage) for flexibility
- In-memory storage implementation (MemStorage) as default
- Designed for easy migration to database-backed storage (PostgreSQL via Drizzle ORM)
- Database schema defined in shared/schema.ts using Drizzle

**Session Management**
- UUID-based session tracking
- Progress persistence (current step tracking)
- Completion timestamp recording
- Time-spent tracking per question

### Data Model

**Core Entities**
- Questions: Ordered quiz questions with multiple-choice options (supports icons)
- Sessions: User quiz sessions with start/completion timestamps and progress tracking
- Responses: Individual answers linked to sessions and questions with timing data
- Users: Admin authentication (schema defined but not actively used in current flow)

**Question Types**
- Single-select questions (auto-advance on selection)
- Multi-select questions (require explicit "Next" button)
- Options can include emoji icons for visual engagement

### Development & Deployment

**Development Setup**
- Hot module replacement via Vite in development mode
- Separate client and server watch processes
- Custom error overlay for runtime errors (Replit-specific)

**Build Process**
- Client: Vite builds optimized React bundle to dist/public
- Server: esbuild bundles Express server to dist/index.js
- Static assets served from compiled frontend in production

**Environment Configuration**
- DATABASE_URL environment variable for PostgreSQL connection (Neon serverless)
- NODE_ENV determines development vs. production behavior
- Conditional Replit-specific plugins for development tooling

## External Dependencies

### Database
- **Neon Serverless PostgreSQL** (@neondatabase/serverless) - Cloud PostgreSQL database
- **Drizzle ORM** - Type-safe database toolkit and query builder
- **drizzle-kit** - Schema migrations and database push commands
- Currently configured for PostgreSQL but not actively connected (in-memory storage used)

### UI Component Libraries
- **Radix UI** - Comprehensive set of headless, accessible UI primitives (20+ component packages)
- **shadcn/ui** - Pre-styled component implementations built on Radix UI
- **Embla Carousel** - Testimonial carousel component
- **Recharts** - Chart components for admin dashboard analytics

### Utilities & Validation
- **Zod** - Schema validation for API requests and form data
- **React Hook Form** - Form state management with validation
- **class-variance-authority** - Component variant styling utilities
- **clsx & tailwind-merge** - Conditional className utilities

### Third-Party Services
- **WhatsApp Business** - Fixed floating button links to WhatsApp number (5521972072886)
- **Google Fonts** - Typography loaded via CDN (multiple font families)

### Asset Management
- Logo image and testimonial photos stored in attached_assets directory
- Referenced via Vite alias (@assets) for type-safe imports

### Session Storage
- Currently: In-memory Map-based storage on server restart
- Prepared for: PostgreSQL via Drizzle ORM with connection pooling
- Migration path: Implement database-backed IStorage interface