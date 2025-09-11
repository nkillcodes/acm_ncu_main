# Overview

This is a full-stack web application for the ACM Student Chapter at NCU (Netaji Subhas University of Technology). It's a modern React-based website showcasing the chapter's activities, events, team members, and achievements. The application uses a monorepo structure with separate client and server directories, built on top of Express.js backend and React frontend with TypeScript throughout.

# User Preferences

Preferred communication style: Simple, everyday language.

# System Architecture

## Frontend Architecture
- **Framework**: React 18 with TypeScript using Vite as the build tool
- **Routing**: Wouter for client-side routing with page-based structure
- **UI Framework**: Shadcn/ui components built on top of Radix UI primitives
- **Styling**: Tailwind CSS with CSS variables for theming and a dark mode design system
- **State Management**: TanStack Query (React Query) for server state management
- **Form Handling**: React Hook Form with Zod validation through @hookform/resolvers

## Backend Architecture
- **Runtime**: Node.js with Express.js framework
- **Language**: TypeScript with ES modules
- **Database ORM**: Drizzle ORM configured for PostgreSQL
- **Storage Layer**: Abstracted storage interface with in-memory implementation for development
- **Development Server**: Custom Vite integration for hot module replacement in development

## Project Structure
- **Monorepo Layout**: Shared schema and types between client/server in `/shared` directory
- **Client**: React application in `/client` with organized pages, components, and UI library
- **Server**: Express API in `/server` with modular routing and storage abstraction
- **Database**: PostgreSQL with Drizzle ORM and migration support

## Design System
- **Component Library**: Custom implementation of Shadcn/ui with Radix UI primitives
- **Theme**: Dark-first design with CSS custom properties for colors
- **Typography**: Inter font family with responsive design patterns
- **Icons**: Lucide React icon library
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