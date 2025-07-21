# English Learning Platform - replit.md

## Overview

This is a comprehensive English learning web application built with a full-stack architecture. The platform provides interactive lessons, vocabulary practice, speaking exercises, writing practice, listening comprehension, live sessions, community features, and certificate programs for English language learners.

## User Preferences

Preferred communication style: Simple, everyday language.

## System Architecture

### Frontend Architecture
- **Framework**: React 18 with TypeScript
- **Build Tool**: Vite for fast development and optimized builds
- **Routing**: Wouter for lightweight client-side routing
- **State Management**: TanStack React Query for server state management
- **Styling**: Tailwind CSS with shadcn/ui component library
- **UI Components**: Radix UI primitives for accessibility and consistency

### Backend Architecture
- **Runtime**: Node.js with Express.js framework
- **Language**: TypeScript with ES modules
- **Development**: TSX for TypeScript execution in development
- **API Structure**: RESTful API with `/api` prefix for all endpoints

### Data Storage Solutions
- **Database**: PostgreSQL with Drizzle ORM
- **Database Client**: Neon Database serverless driver
- **Schema Management**: Drizzle Kit for migrations and schema management
- **In-Memory Storage**: Fallback MemStorage class for development/testing

### Authentication and Authorization
- **Session Management**: Connect-pg-simple for PostgreSQL session storage
- **User Roles**: Multi-role system (student, teacher, admin)
- **User Levels**: Proficiency-based levels (beginner, intermediate, advanced)

## Key Components

### Database Schema
- **Users**: Profile management with roles, levels, points, and streak tracking
- **Lessons**: Categorized learning content with progress tracking
- **User Progress**: Individual lesson completion and scoring
- **Achievements**: Gamification system with various achievement types
- **Forum Posts**: Community discussion system
- **Live Sessions**: Real-time learning sessions management

### Core Features
1. **Learning Modules**: Grammar, vocabulary, speaking, listening, writing
2. **Interactive Exercises**: Quizzes, flashcards, pronunciation practice
3. **Progress Tracking**: Points system, streaks, completion rates
4. **Community Features**: Forums, study groups, peer interaction
5. **Live Sessions**: Real-time tutoring and group lessons
6. **Certification System**: Completion certificates and skill validation

### UI Components
- **Responsive Design**: Mobile-first approach with desktop optimization
- **Component Library**: shadcn/ui for consistent design system
- **Interactive Elements**: Modals, dropdowns, progress indicators
- **Accessibility**: Radix UI primitives ensure WCAG compliance

## Data Flow

### Client-Server Communication
1. Frontend makes API requests to Express backend
2. Backend processes requests and interacts with PostgreSQL database
3. Drizzle ORM handles database queries and type safety
4. React Query manages client-side caching and synchronization

### User Journey
1. User authentication and profile creation
2. Lesson selection based on level and preferences
3. Interactive exercise completion with real-time feedback
4. Progress tracking and achievement unlocking
5. Community participation and peer learning

## External Dependencies

### Database and ORM
- **PostgreSQL**: Primary database engine
- **Drizzle ORM**: Type-safe database queries and migrations
- **Neon Database**: Serverless PostgreSQL hosting

### UI and Styling
- **Tailwind CSS**: Utility-first CSS framework
- **Radix UI**: Headless UI components
- **Lucide React**: Icon library
- **Embla Carousel**: Touch-friendly carousel component

### Development Tools
- **Vite**: Build tool with hot module replacement
- **TypeScript**: Type safety and better developer experience
- **ESBuild**: Fast JavaScript bundler for production

### Additional Libraries
- **React Hook Form**: Form validation and management
- **Date-fns**: Date manipulation utilities
- **Class Variance Authority**: Conditional CSS class management

## Deployment Strategy

### Build Process
- **Development**: Vite dev server with HMR for frontend, TSX for backend
- **Production**: Vite build for frontend, ESBuild for backend bundling
- **Static Assets**: Frontend builds to `dist/public` directory

### Environment Configuration
- **Database URL**: Required environment variable for PostgreSQL connection
- **Node Environment**: Separate configurations for development/production
- **Replit Integration**: Special handling for Replit development environment

### File Structure
- **Client**: React application in `/client` directory
- **Server**: Express backend in `/server` directory  
- **Shared**: Common types and schemas in `/shared` directory
- **Migrations**: Database migrations in `/migrations` directory

The application uses a monorepo structure with clear separation between frontend, backend, and shared code, making it maintainable and scalable for a comprehensive English learning platform.