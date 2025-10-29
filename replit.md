# Prep AI - AI-Powered DSA & Aptitude Practice Platform

## Overview

Prep AI is a systematic learning platform for mastering Data Structures & Algorithms (DSA) and aptitude questions. The application provides AI-powered hints and explanations using Google's Gemini AI, tracks user progress with streak mechanics, and offers a comprehensive question bank organized by topic and difficulty. The platform emphasizes focused practice with a clean, professional interface inspired by LeetCode and HackerRank.

## User Preferences

Preferred communication style: Simple, everyday language.

## System Architecture

### Frontend Architecture

**Technology Stack:**
- React with TypeScript for type-safe component development
- Vite as the build tool and development server
- Wouter for lightweight client-side routing
- TanStack Query (React Query) for server state management
- Tailwind CSS for utility-first styling
- shadcn/ui component library (Radix UI primitives with custom styling)

**Design System:**
- Custom color system with light/dark theme support via ThemeProvider
- Professional color palette: Primary (#1976D2), Secondary (#4CAF50), Accent (#FF9800)
- Typography: Inter for UI, Roboto/Roboto Mono for code-adjacent content
- Spacing primitives using Tailwind's scale (2, 4, 8, 12, 16)
- Responsive grid layouts with mobile-first approach

**Key Pages:**
- Landing page for unauthenticated users with feature highlights
- Dashboard showing user stats, progress, and streaks
- Questions page with filtering by topic, difficulty, and type (DSA/Aptitude)
- QuestionView for individual problem solving with AI hints and explanations

**State Management:**
- React Query for API data fetching and caching
- Local React context for theme preferences
- Session-based authentication state

### Backend Architecture

**Technology Stack:**
- Node.js with Express framework
- TypeScript for type safety across the stack
- PostgreSQL database via Neon serverless
- Drizzle ORM for type-safe database operations
- Passport.js with OpenID Connect for Replit authentication
- Session management with connect-pg-simple (PostgreSQL session store)

**API Design:**
- RESTful endpoints under `/api` prefix
- Authentication middleware protecting all API routes
- Separation of concerns: routes, storage layer, and AI integration

**Core Routes:**
- `/api/auth/user` - Get current authenticated user
- `/api/questions` - List all questions with metadata
- `/api/questions/:id` - Get individual question details
- `/api/progress` - User progress tracking and statistics
- `/api/hint` - Generate AI-powered hints
- `/api/explanation` - Generate detailed explanations
- `/api/feedback` - AI feedback on user solutions

### Database Schema

**Tables:**
- `users` - User profiles with streak tracking, theme preferences, and authentication data
- `questions` - Problem repository with title, description, difficulty, topic, type, hints, solutions, examples, test cases
- `userProgress` - Junction table tracking completion status, attempts, hints used, and user answers per question
- `sessions` - Express session storage (required for Replit Auth)

**Key Relationships:**
- User has many UserProgress records (one per question attempted)
- Question has many UserProgress records (tracking all user attempts)

**Data Types:**
- Questions support both DSA and aptitude problem types
- Difficulty levels: Easy, Medium, Hard
- JSONB fields for examples and test cases
- Timestamp tracking for streaks and activity

### Authentication & Authorization

**Replit Auth Integration:**
- OpenID Connect (OIDC) flow via Passport.js
- Session-based authentication with secure, httpOnly cookies
- Automatic session refresh and token management
- User profile syncing (email, name, profile image)
- Protected routes requiring authentication middleware

**Session Management:**
- PostgreSQL-backed sessions for persistence across deployments
- 7-day session TTL with automatic cleanup
- Session secret from environment variables

## External Dependencies

### Third-Party Services

**Google Gemini AI:**
- Model: `gemini-2.0-flash-exp`
- Purpose: Generate contextual hints and detailed explanations for coding problems
- API Key: Required via `GEMINI_API_KEY` environment variable
- Functions:
  - `generateHint()` - Provides 2-3 sentence hints focusing on patterns and approaches
  - `generateExplanation()` - Step-by-step solution breakdowns
  - `provideFeedback()` - Evaluates user solutions and provides improvement suggestions

**Replit Authentication:**
- OIDC issuer: `https://replit.com/oidc` (configurable via `ISSUER_URL`)
- Required environment variables: `REPL_ID`, `SESSION_SECRET`
- Provides user identity management and SSO

### Database

**Neon PostgreSQL:**
- Serverless PostgreSQL with WebSocket connections
- Connection string: `DATABASE_URL` environment variable
- Connection pooling via `@neondatabase/serverless`
- Drizzle ORM for migrations and schema management

### UI Component Library

**shadcn/ui (Radix UI):**
- Comprehensive set of accessible, unstyled components
- Custom styled with Tailwind CSS
- Components used: Accordion, Alert Dialog, Avatar, Badge, Button, Card, Checkbox, Dialog, Dropdown Menu, Form, Input, Label, Progress, Select, Separator, Tabs, Textarea, Toast, Tooltip

### Build & Development Tools

**Vite Plugins:**
- `@vitejs/plugin-react` - React Fast Refresh support
- `@replit/vite-plugin-runtime-error-modal` - Enhanced error reporting
- `@replit/vite-plugin-cartographer` - Development tooling (dev only)
- `@replit/vite-plugin-dev-banner` - Environment indicators (dev only)

### Utility Libraries

- `clsx` + `tailwind-merge` - Conditional CSS class composition
- `class-variance-authority` - Component variant management
- `date-fns` - Date manipulation for streak calculations
- `zod` - Runtime schema validation with Drizzle integration
- `nanoid` - Unique ID generation
- `memoizee` - Function memoization for OIDC config