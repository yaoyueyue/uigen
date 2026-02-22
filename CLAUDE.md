# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## Project Overview

UIGen is an AI-powered React component generator with live preview. It uses Claude to generate React components based on natural language descriptions, displays them in real-time, and provides a virtual file system (no files written to disk).

## Tech Stack

- **Framework**: Next.js 15 with App Router, React 19, TypeScript
- **Styling**: Tailwind CSS v4
- **Database**: Prisma with SQLite (dev.db)
- **AI**: Anthropic Claude AI via Vercel AI SDK (@ai-sdk/anthropic)
- **Testing**: Vitest with React Testing Library
- **UI Components**: Radix UI primitives, shadcn/ui patterns

## Common Commands

### Development
```bash
npm run dev              # Start dev server with Turbopack
npm run dev:daemon       # Start dev server in background (logs to logs.txt)
```

### Database
```bash
npm run setup            # Install deps, generate Prisma client, run migrations
npx prisma generate      # Generate Prisma client (outputs to src/generated/prisma)
npx prisma migrate dev   # Run database migrations
npm run db:reset         # Reset database (WARNING: deletes all data)
```

### Build & Quality
```bash
npm run build            # Production build
npm run start            # Start production server
npm run lint             # Run ESLint
npm run test             # Run Vitest tests
```

**Note**: All commands require `NODE_OPTIONS='--require ./node-compat.cjs'` prefix (already in package.json scripts).

### Running Single Tests
```bash
npx vitest run path/to/test.test.tsx       # Run specific test file
npx vitest run -t "test name pattern"      # Run tests matching pattern
```

## Architecture

### Virtual File System
The core of UIGen is a **VirtualFileSystem** class (`src/lib/file-system.ts`) that maintains an in-memory file tree. No files are written to disk during component generation.

- `VirtualFileSystem`: Implements file operations (create, read, update, delete, rename)
- Supports serialization/deserialization for database persistence
- Used by AI tools to create and modify component files

### AI Integration

**Model Provider** (`src/lib/provider.ts`):
- If `ANTHROPIC_API_KEY` is set in `.env`, uses Claude Haiku 4.5
- Without API key, uses `MockLanguageModel` that returns static components
- Mock provider generates Counter, Form, or Card components based on prompt keywords

**AI Tools** (used by Claude during generation):
- `str_replace_editor` (`src/lib/tools/str-replace.ts`): Create, view, and edit files via string replacement
- `file_manager` (`src/lib/tools/file-manager.ts`): List and manage file structure

**Chat API** (`src/app/api/chat/route.ts`):
- Streams responses using Vercel AI SDK's `streamText`
- Reconstructs VirtualFileSystem from serialized state
- Saves messages and file state to database on completion (for authenticated users)
- Uses prompt caching for system messages

### Authentication & Data Model

**Auth** (`src/lib/auth.ts`):
- JWT-based sessions stored in cookies
- Bcrypt password hashing
- Anonymous users supported (projects created without userId)

**Prisma Schema** (`prisma/schema.prisma`):
- `User`: email, password, projects relation
- `Project`: name, userId (nullable), messages (JSON), data (VirtualFileSystem JSON)
- SQLite database, Prisma client generated to `src/generated/prisma`

**Actions** (`src/actions/`):
- Server actions for project CRUD operations
- `create-project.ts`, `get-project.ts`, `get-projects.ts`

### Frontend Architecture

**Contexts** (`src/lib/contexts/`):
- `chat-context.tsx`: Manages chat state, messages, streaming responses
- `file-system-context.tsx`: Provides VirtualFileSystem state to components

**Main UI Flow**:
1. User describes component in chat (`src/components/chat/`)
2. Chat context sends request to `/api/chat` with messages + serialized file system
3. AI generates component using tools, streams response
4. File system context updates with new/modified files
5. Preview component (`src/components/preview/`) renders components in iframe
6. Editor component (`src/components/editor/`) shows code with Monaco Editor

### Component Structure
- `src/components/auth/`: Login, signup, anonymous user flow
- `src/components/chat/`: Chat interface, message display, input
- `src/components/editor/`: Code editor with Monaco
- `src/components/preview/`: Live preview iframe with hot reload
- `src/components/ui/`: Reusable UI components (Radix-based)

### Middleware
`src/middleware.ts` protects `/api/projects` and `/api/filesystem` routes, requiring authentication.

## Important Patterns

### File System Operations
Always work with VirtualFileSystem methods:
```typescript
fileSystem.createFile(path, content)
fileSystem.updateFile(path, content)
fileSystem.readFile(path)
fileSystem.deleteFile(path)
```

### Serialization for Database
Projects store file system as JSON:
```typescript
const serialized = fileSystem.serialize()  // Record<string, FileNode>
fileSystem.deserializeFromNodes(data)      // Restore from DB
```

### AI Tool Parameters
The `str_replace_editor` tool accepts:
- `command`: "view" | "create" | "str_replace" | "insert"
- `path`: File path (e.g., "/components/Button.jsx")
- `file_text`: Content for "create" command
- `old_str`, `new_str`: For "str_replace" command

### Testing
Tests use Vitest + React Testing Library. Environment configured for jsdom. Path aliases work via `vite-tsconfig-paths`.

## Optional Configuration

**.env**:
```
ANTHROPIC_API_KEY=your-api-key-here  # Optional; uses mock provider if not set
```
