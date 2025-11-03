# Tower Tactics - Mythological Card Battle

## Overview

Tower Tactics is a turn-based card battle game featuring Slavic and Norse mythology characters. Players build custom decks of unit and bonus cards to battle against an AI opponent. The objective is to destroy the enemy's main tower while defending your own. The game features a deck builder system, strategic unit deployment, tower defense mechanics, and a supply resource system that grows each turn.

## Recent Changes

**November 3, 2025 - Game Mechanics & Lore Update**
- Fixed supply system: Now increases +4 per turn with maximum cap of 12 (progression: Turn 1=3, Turn 2=7, Turn 3=11, Turn 4+=12)
- Side towers confirmed to have HP stats (15 HP each) with destruction mechanics fully functional
- Added background music that plays automatically on user interaction (clicking Quick Play or Deck Builder)
- Enhanced all 16 cards with rich, personalized lore-based descriptions rooted in Slavic and Norse mythology:
  - Unit cards feature detailed backstories connecting to their mythological origins
  - Bonus cards describe the divine powers of Slavic gods (Perun, Svarog, Lada, Dazhbog)
  - Descriptions provide immersive storytelling while maintaining gameplay clarity

**November 3, 2025 - UI Enhancement Update**
- Updated Card component with interactive hover tooltips showing card description and abilities
- Added info button (i) to cards that opens a detailed modal dialog with complete card statistics
- Implemented darker mythology-themed color scheme throughout the application:
  - Dark purple gradient backgrounds (#1a1625 to #2d1b3d)
  - Glassmorphism effects with backdrop blur
  - Purple and pink accent colors for buttons and highlights
  - Darker UI panels with semi-transparent backgrounds
- Updated all major components (Menu, GameUI, DeckBuilder) to match the new darker theme
- Configured Vite for Replit environment with proper host, port, and HMR settings

## User Preferences

Preferred communication style: Simple, everyday language.

## System Architecture

### Frontend Architecture

**Technology Stack**
- React 18 with TypeScript for component-based UI
- Vite as the build tool and development server
- TailwindCSS for styling with custom theming
- Radix UI for accessible component primitives
- Framer Motion for animations and transitions
- React Three Fiber (@react-three/fiber) and Drei for 3D graphics capabilities
- Zustand for state management with subscribeWithSelector and persist middleware
- TanStack React Query for server state management

**Design Patterns**
- Component-based architecture with separation of concerns
- Custom hooks for business logic (useCardGame, useDeckBuilder, useAudio, useGame)
- Store-based state management using Zustand
- TypeScript for type safety across the application
- Path aliases (@/ and @shared/) for cleaner imports

**Key UI Components**
- Menu: Main entry point with game instructions, dark mythology theme with glowing purple title
- DeckBuilder: Card collection and deck construction interface with dark panels
- GameUI: Main gameplay interface with battlefield, hand, and towers in dark theme
- Card: Reusable card component with:
  - Rarity-based border styling (darker colors for mythology theme)
  - Hover tooltips showing description and abilities
  - Info button that opens detailed modal with full card statistics
  - Visual feedback with glow effects on hover
- BattlefieldUnit: Deployed unit representation with health bars
- Tower: Tower components with health tracking

### Backend Architecture

**Technology Stack**
- Node.js with Express for the HTTP server
- TypeScript with ES modules
- In-development mode: Vite middleware for HMR (Hot Module Replacement)
- In-production mode: Static file serving from dist/public

**Design Patterns**
- RESTful API structure (routes prefixed with /api)
- Middleware-based request/response logging
- Error handling middleware for consistent error responses
- Storage abstraction layer (IStorage interface)
- Current implementation uses in-memory storage (MemStorage class)
- Ready for database migration with existing interface

**Server Structure**
- Express server setup with JSON/URL-encoded body parsing
- Custom logging middleware for API request tracking
- Vite integration for development with custom error handling
- Separate production build process bundling server code

### Data Storage Solutions

**Current Implementation**
- In-memory storage using Map data structures
- User management system with username/password authentication ready
- Drizzle ORM configured for PostgreSQL migration
- Schema defined in shared/schema.ts with user table structure

**Database Configuration**
- Drizzle Kit configured for PostgreSQL dialect
- Schema location: ./shared/schema.ts
- Migrations output: ./migrations directory
- Connection via DATABASE_URL environment variable
- Uses @neondatabase/serverless for PostgreSQL connectivity

**Future Migration Path**
- IStorage interface allows seamless transition from MemStorage to database implementation
- Zod validation schemas ready via drizzle-zod integration
- Prepared for user authentication and session management

### Game State Management

**Card Game System**
- Zustand store (useCardGame) manages entire game state
- Turn-based gameplay with player/AI phases
- Unit deployment and combat mechanics
- Supply resource system that increases each turn
- Victory/defeat conditions based on main tower destruction
- Combat log tracking for player feedback

**Deck Building System**
- Zustand store (useDeckBuilder) with persistence
- Card collection management with unlock system
- Custom deck creation (16 cards: 12 units, 4 bonus cards)
- Deck validation ensuring proper composition
- Active deck selection and storage

**Audio System**
- Separate audio state management (useAudio)
- Background music, hit sounds, and success sounds
- Mute/unmute functionality
- Sound cloning for overlapping playback effects

### Shared Type Definitions

**Location: shared/ directory**
- cardGame.ts: Core game types (Card, Unit, Tower, GameState, etc.)
- cardDatabase.ts: Card data definitions and collections
- deckBuilder.ts: Deck validation and management types
- schema.ts: Database schema with Drizzle ORM and Zod validation

**Benefits**
- Type safety between client and server
- Single source of truth for game mechanics
- Consistent validation rules across application layers

## External Dependencies

### Third-Party UI Libraries
- Radix UI: Comprehensive suite of accessible component primitives (accordion, dialog, dropdown, tooltip, etc.)
- Framer Motion: Animation library for smooth UI transitions
- cmdk: Command palette component
- class-variance-authority: Utility for managing component variants
- Lucide React: Icon library

### 3D Graphics Libraries
- @react-three/fiber: React renderer for Three.js
- @react-three/drei: Useful helpers for React Three Fiber
- @react-three/postprocessing: Post-processing effects
- vite-plugin-glsl: GLSL shader support in Vite

### Database & Data Management
- Drizzle ORM: TypeScript ORM for PostgreSQL
- @neondatabase/serverless: Neon serverless PostgreSQL driver
- Zod: TypeScript-first schema validation
- drizzle-zod: Integration between Drizzle and Zod

### State Management & Data Fetching
- Zustand: Lightweight state management
- TanStack React Query: Server state management and caching

### Development Tools
- Vite: Build tool and dev server
- tsx: TypeScript execution for Node.js
- esbuild: JavaScript bundler for production builds
- @replit/vite-plugin-runtime-error-modal: Development error overlay

### Styling & Fonts
- TailwindCSS: Utility-first CSS framework
- @fontsource/inter: Inter font family
- PostCSS & Autoprefixer: CSS processing

### Audio Assets
- Expects audio files in /sounds/ directory:
  - background.mp3 (looping background music)
  - hit.mp3 (combat sound effect)
  - success.mp3 (victory sound effect)

### Session Management
- connect-pg-simple: PostgreSQL session store (configured but not yet implemented)
- Ready for Express session middleware integration