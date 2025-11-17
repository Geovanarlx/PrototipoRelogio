# Overview

This is an interactive accessibility application featuring a 3D clock with visual noise detection capabilities, designed to help deaf individuals by providing visual feedback when sounds are detected in their environment. The application combines a real-time 3D visualization built with React Three Fiber with Web Audio API-based noise detection, creating an accessible interface that translates audio events into visual indicators.

The application displays an animated 3D clock face that responds to ambient noise levels detected through the user's microphone, with customizable sensitivity settings and both light/dark theme support.

# User Preferences

Preferred communication style: Simple, everyday language.

# System Architecture

## Frontend Architecture

**Framework & Build System**
- React 18 with TypeScript for type-safe component development
- Vite as the build tool and dev server, configured with custom aliases (@/ and @shared/)
- Hot Module Replacement (HMR) enabled for rapid development

**3D Rendering & Animation**
- React Three Fiber (@react-three/fiber) for declarative 3D scene management
- Three.js as the underlying WebGL renderer
- @react-three/drei for helper components (Text, RoundedBox, OrbitControls)
- @react-three/postprocessing for visual effects
- GLSL shader support via vite-plugin-glsl for custom graphics

**UI Component System**
- Radix UI primitives for accessible, unstyled components (30+ components including dialogs, sliders, switches, tooltips)
- Tailwind CSS for utility-first styling with custom design tokens
- shadcn/ui component patterns for consistent UI implementation
- CSS custom properties for theme variables supporting light/dark modes

**State Management**
- Custom React hooks for local component state (useNoiseDetection)
- React context for potential global state sharing
- No external state management library, keeping state close to components

**Audio Processing**
- Web Audio API for microphone input and frequency analysis
- Real-time audio level monitoring using AnalyserNode
- Custom useNoiseDetection hook encapsulating all audio logic with configurable sensitivity thresholds
- Noise event history tracking with timestamps and intensity levels

## Backend Architecture

**Server Framework**
- Express.js HTTP server with TypeScript
- ESM module system throughout the codebase
- Development mode with tsx for TypeScript execution
- Production build using esbuild for server bundling

**API Design**
- RESTful API structure with /api prefix for all routes
- Placeholder route registration system in server/routes.ts
- Request logging middleware for API calls with duration tracking and response capture
- Error handling middleware for centralized error responses

**Development Environment**
- Vite dev server middleware integration in development mode
- Custom logging system with timestamps
- Runtime error overlay for debugging (@replit/vite-plugin-runtime-error-modal)

## Data Storage Solutions

**Database Layer**
- PostgreSQL as the primary database (configured via Drizzle)
- Neon Serverless PostgreSQL adapter (@neondatabase/serverless) for edge/serverless deployment
- Connection via DATABASE_URL environment variable

**ORM & Schema Management**
- Drizzle ORM for type-safe database queries
- Schema defined in shared/schema.ts for isomorphic access
- Zod integration for runtime validation (drizzle-zod)
- Migration system with drizzle-kit (migrations output to ./migrations directory)

**Storage Interface Pattern**
- Abstract IStorage interface defining CRUD operations
- MemStorage in-memory implementation for development/testing
- Designed for easy swapping to database-backed implementation
- User entity example: id (serial), username (unique text), password (text)

**Data Models**
- Users table with basic authentication fields
- Type-safe insert and select types generated from schema
- Shared types between client and server via @shared alias

## External Dependencies

**Database & Hosting**
- Neon Serverless PostgreSQL for production database
- Designed for deployment on platforms supporting PostgreSQL
- Environment-based configuration (DATABASE_URL required)

**UI Component Libraries**
- Radix UI suite for accessible component primitives
- Fontsource for self-hosted Inter font files
- Lucide React for icon components

**Development Tools**
- TypeScript compiler for type checking
- PostCSS with Tailwind CSS and Autoprefixer
- ESBuild for fast production builds
- Replit-specific tooling for deployment integration

**3D Graphics**
- Three.js ecosystem (@react-three/fiber, @react-three/drei, @react-three/postprocessing)
- WebGL for hardware-accelerated rendering

**Utilities**
- clsx and tailwind-merge for className management
- class-variance-authority for component variant patterns
- date-fns for date formatting
- nanoid for unique ID generation

**Asset Support**
- GLTF/GLB 3D model formats
- Audio files (MP3, OGG, WAV)
- Font files (JSON format for three.js)