# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## Project Overview

This is a Kanban board application built with Next.js 15, TypeScript, Tailwind CSS, and Prisma ORM. The application uses PostgreSQL as the database and includes a Docker Compose setup for local development.

## Database Schema

The application uses Prisma ORM with a PostgreSQL database. Key models include:
- **Board**: Main kanban boards with title, description
- **Column**: Board columns with customizable colors and positions  
- **Task**: Individual tasks with priority levels (LOW, MEDIUM, HIGH, URGENT), due dates, and completion status

All models use cascading deletes and position-based ordering within their parent containers.

## Development Commands

```bash
# Start development server with Turbopack
npm run dev

# Build for production with Turbopack
npm run build

# Start production server
npm start

# Run ESLint
npm run lint

# Start PostgreSQL database (Docker)
docker-compose up -d

# Database operations (Prisma)
npx prisma generate      # Generate Prisma client
npx prisma db push       # Push schema to database
npx prisma studio        # Open Prisma Studio GUI
npx prisma migrate dev   # Create and apply migrations
```

## Architecture

- **Framework**: Next.js 15 with App Router and Turbopack
- **Styling**: Tailwind CSS v4 with PostCSS
- **UI Components**: shadcn/ui (New York style, configured in components.json)
- **Icons**: Lucide React
- **Database**: PostgreSQL with Prisma ORM
- **TypeScript**: Full TypeScript support with strict configuration, path aliases (`@/*`)
- **Fonts**: Geist Sans and Geist Mono from Google Fonts
- **Utilities**: clsx and tailwind-merge for conditional styling

## Database Setup

1. Start PostgreSQL: `docker-compose up -d`
2. DATABASE_URL is already configured in `.env` file: `postgresql://user:password@localhost:5432/kanban-app`
3. Generate Prisma client: `npx prisma generate`
4. Push schema to database: `npx prisma db push`

Note: Docker credentials are `user:password` but the docker-compose.yml shows username as `posgres` (typo) with password `5421`.

## Key Directories

- `app/` - Next.js App Router pages and layouts
- `prisma/` - Database schema and migrations
- `lib/` - Utility functions (includes shadcn/ui utilities)
- `public/` - Static assets
- `components/` - Will contain shadcn/ui components (via components.json config)

## Notes

- Uses Turbopack for faster builds and development
- ESLint configured with Next.js TypeScript rules
- Database credentials for local development are in docker-compose.yml
- Currently shows default Next.js starter page; kanban functionality to be implemented