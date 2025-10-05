# AI Ad Creative Generator

## Overview

An AI-powered web application that generates professional Instagram-ready ad creatives by combining model and product images with creative text prompts. Built as an MVP to validate core functionality, this tool uses Google's Gemini AI to create multiple ad variations in square format (1080x1080px) optimized for social media advertising.

The application focuses on speed and simplicity - no user authentication, no payment systems, just a straightforward interface for uploading images, providing creative direction, and generating professional ad content.

## User Preferences

Preferred communication style: Simple, everyday language.

## System Architecture

### Frontend Architecture

**Technology Stack:**
- **React 18** with TypeScript for type-safe component development
- **Vite** as the build tool and development server for fast HMR (Hot Module Replacement)
- **Wouter** for lightweight client-side routing
- **TanStack Query (React Query)** for server state management and caching
- **Tailwind CSS** for utility-first styling with a custom design system

**UI Component Library:**
- **shadcn/ui** components built on Radix UI primitives
- Custom theme using "New York" style variant
- Comprehensive component library including forms, dialogs, cards, buttons, and toast notifications
- Design system based on clean utility design principles with purple (#8B5CF6) as primary brand color
- Support for light/dark mode theming

**Key Frontend Patterns:**
- Component-based architecture with reusable UI primitives
- Form handling without complex validation libraries (keeping MVP simple)
- File upload with drag-and-drop support via HTML5 File API
- Image preview functionality before generation
- Responsive design with mobile-first approach using Tailwind breakpoints

### Backend Architecture

**Technology Stack:**
- **Express.js** on Node.js for the HTTP server
- **TypeScript** throughout for type safety
- **Multer** middleware for handling multipart/form-data file uploads
- **Zod** for runtime schema validation

**API Design:**
- RESTful endpoint: `POST /api/generate`
- Accepts multipart form data with two image files and text parameters
- File size limit: 5MB per image
- Accepted formats: JPEG and PNG only
- Validates input using Zod schemas before processing

**Server Architecture Decisions:**
- Single-file server setup (`server/index.ts`) for simplicity
- Request/response logging middleware for debugging
- Error handling middleware for consistent error responses
- File uploads temporarily stored in `uploads/` directory
- Static file serving in production via Vite build output

### AI Integration

**Google Gemini API:**
- Model: `gemini-2.0-flash-preview-image-generation`
- Generates 1-3 ad creative variations per request
- Uses multimodal input (two images + text prompt)
- System prompt engineered for professional ad creative generation
- Output: Base64-encoded images with MIME type metadata

**Processing Flow:**
1. Accept model image and product image as uploads
2. Read files from disk into byte arrays
3. Construct system and user prompts with creative direction
4. Send to Gemini with both images and prompt
5. Receive generated creative variations
6. Return as JSON array with base64 image data

### Data Storage

**Current Implementation:**
- **No persistent database** in MVP
- In-memory storage stub (`MemStorage` class) prepared for future expansion
- Uploaded files stored temporarily on filesystem via Multer
- Generated creatives returned directly to client (not persisted)

**Database Configuration (Prepared but Unused):**
- Drizzle ORM configured for PostgreSQL via `@neondatabase/serverless`
- Schema definition file exists (`shared/schema.ts`) but minimal
- Migration directory setup (`./migrations`)
- Environment variable: `DATABASE_URL` required when database features are added

**Rationale for No Database:**
Following MVP principle of validating core functionality first. Database will be added when features requiring persistence are developed (user accounts, creative history, etc.).

### File Structure

**Monorepo Organization:**
```
/client       - React frontend application
/server       - Express backend server
/shared       - Shared TypeScript types and schemas
/attached_assets - Static assets and documentation
```

**Configuration Files:**
- `vite.config.ts` - Frontend build and dev server configuration
- `tsconfig.json` - TypeScript compiler options with path aliases
- `tailwind.config.ts` - Design system tokens and theme configuration
- `drizzle.config.ts` - Database ORM configuration (future use)

## External Dependencies

### Third-Party Services

**Google Gemini AI:**
- Primary AI service for image generation
- API Key required: `GEMINI_API_KEY` environment variable
- Model: `gemini-2.0-flash-preview-image-generation`
- Handles multimodal inputs (images + text)

### Database (Configured but Not Active)

**Neon PostgreSQL:**
- Serverless PostgreSQL provider
- Connection via `@neondatabase/serverless` driver
- Drizzle ORM as the query builder
- Environment variable: `DATABASE_URL`
- Currently not used in MVP but infrastructure ready for future features

### UI Component Dependencies

**Radix UI:**
- Unstyled, accessible component primitives
- Used for: dialogs, popovers, tooltips, dropdowns, accordions, tabs, etc.
- Provides ARIA-compliant interactions and keyboard navigation

**Additional Libraries:**
- `class-variance-authority` - Type-safe variant styling
- `clsx` + `tailwind-merge` - Conditional className utilities
- `cmdk` - Command palette components
- `date-fns` - Date formatting utilities
- `lucide-react` - Icon library
- `react-day-picker` - Date picker components
- `recharts` - Charting library (prepared for analytics)
- `vaul` - Drawer/bottom sheet components

### Development Tools

**Replit Integration:**
- `@replit/vite-plugin-runtime-error-modal` - Runtime error overlay
- `@replit/vite-plugin-cartographer` - Development tooling (dev mode only)
- `@replit/vite-plugin-dev-banner` - Development banner (dev mode only)

### Build & Development

**Core Build Tools:**
- Vite for frontend bundling and dev server
- esbuild for backend bundling in production
- tsx for TypeScript execution in development
- PostCSS with Tailwind and Autoprefixer

**Font Loading:**
- Google Fonts: Inter (weights: 400, 500, 600, 700)
- Preconnected to fonts.googleapis.com for performance