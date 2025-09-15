# Overview

This is a comprehensive full-stack web application for the ACM Student Chapter at NCU (Netjai Subhas University of Technology). It's a modern React-based website showcasing the chapter's activities, events, team members, achievements, and membership opportunities. The application uses a monorepo structure with separate client and server directories, built on top of Express.js backend and React frontend with TypeScript throughout.

# Recent Changes

- **Homepage Enhancements (December 2024)**: Added carousel showcasing university/chapter/events, mission statement section, upcoming event banner, why join section, and call-to-action section with statistics
- **About Page Enhancements**: Added vision statement component and enhanced team profile cards with bios and LinkedIn/GitHub links
- **Events Page Enhancements**: Added comprehensive upcoming events section and interactive past events gallery with filterable carousel
- **New Membership Page**: Created complete membership page with hero section, benefits overview, testimonials, and membership tiers
- **Contact Page Enhancements**: Enhanced contact form with proper validation, added social media integration, and embedded YouTube player
- **Social Media Integration**: Updated with real social media handles including Twitter/X, Facebook, Instagram, and YouTube
- **Data Updates**: Updated all content from 2024 to 2025 across the website

# User Preferences

Preferred communication style: Simple, everyday language.

# System Architecture

## Frontend Architecture
- **Framework**: React 18 with TypeScript using Vite as the build tool
- **Routing**: Wouter for client-side routing with page-based structure including new Membership page
- **UI Framework**: Shadcn/ui components built on top of Radix UI primitives
- **Styling**: Tailwind CSS with CSS variables for theming and a dark mode design system
- **State Management**: TanStack Query (React Query) for server state management
- **Form Handling**: React Hook Form with Zod validation through @hookform/resolvers
- **Components**: Modular component architecture with reusable Carousel, CTASection, and other utility components

## Backend Architecture
- **Runtime**: Node.js with Express.js framework
- **Language**: TypeScript with ES modules
- **Database ORM**: Drizzle ORM configured for PostgreSQL
- **Storage Layer**: Abstracted storage interface with in-memory implementation for development
- **Development Server**: Custom Vite integration for hot module replacement in development

## Project Structure
- **Monorepo Layout**: Shared schema and types between client/server in `/shared` directory
- **Client**: React application in `/client` with organized pages (Home, About, Events, Membership, Contact), components, and UI library
- **Server**: Express API in `/server` with modular routing and storage abstraction
- **Database**: PostgreSQL with Drizzle ORM and migration support

## Design System
- **Component Library**: Custom implementation of Shadcn/ui with Radix UI primitives
- **Theme**: Dark-first design with CSS custom properties for colors and consistent glass-effect styling
- **Typography**: Inter font family with responsive design patterns
- **Icons**: Lucide React icon library for consistent iconography
- **Responsive**: Mobile-first approach with Tailwind breakpoints

## Development Tools
- **Build System**: Vite for frontend bundling and development server
- **Type Safety**: Strict TypeScript configuration across all packages
- **Code Quality**: Zod for runtime type validation and schema generation
- **Database Migrations**: Drizzle Kit for schema management and migrations

# External Dependencies

## Database
- **PostgreSQL**: Primary database using Neon serverless PostgreSQL (@neondatabase/serverless)
- **ORM**: Drizzle ORM for type-safe database queries and schema management
- **Migrations**: Drizzle Kit for database schema migrations

## UI and Styling
- **Component Primitives**: Radix UI for accessible, unstyled components
- **Styling**: Tailwind CSS for utility-first styling approach
- **Icons**: Lucide React for consistent iconography
- **Fonts**: Google Fonts (Inter) for typography

## Development and Build
- **Build Tool**: Vite for fast development and optimized production builds
- **Runtime**: Node.js with Express.js for the backend server
- **Type System**: TypeScript for static type checking across the stack
- **Validation**: Zod for runtime schema validation and type inference

## Production Services
- **Deployment**: Configured for Replit deployment with custom Vite plugins
- **Asset Management**: Replit-specific runtime error handling and cartographer integration
- **Environment**: Environment variable configuration for database connections

# Social Media Handles

- **Twitter/X**: https://x.com/acmncu
- **Facebook**: https://www.facebook.com/acmncu/
- **YouTube**: https://www.youtube.com/@northcapuniversityacmstude7009
- **Instagram**: https://www.instagram.com/acmncu/
- **LinkedIn**: https://linkedin.com/company/acm-ncu
- **GitHub**: https://github.com/acm-ncu