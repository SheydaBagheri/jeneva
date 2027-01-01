# jelvana architect

# Jelvana — Architecture Overview

## 1. Project Overview

Jelvana is a web application built with Next.js, React, and TypeScript.

The project follows a modular structure designed to support future feature development, maintainability, and scalability.

## 2. Technology Stack

- **Framework:** Next.js 16 (App Router)
- **UI Library:** React 19
- **Language:** TypeScript
- **Styling:** Tailwind CSS 4
- **Component Library:** shadcn/ui (Base UI)
- **Icons:** Lucide
- **Linting and Formatting:** Biome
- **Package Manager:** npm

## 3. Project Structure

```text
jelvana/
├── app/                # Next.js routes and application layouts
├── components/
│   ├── ui/             # Reusable UI primitives
│   └── shared/         # Shared application components
├── features/           # Feature-specific modules
├── hooks/              # Shared React hooks
├── lib/                # Utilities and shared libraries
├── types/              # Shared TypeScript types
├── public/             # Static assets
├── docs/               # Project documentation
├── biome.json          # Biome configuration
├── components.json     # shadcn/ui configuration
└── package.json        # Dependencies and scripts
```

## 4. Architectural Principles

### App Router

The `app/` directory uses the Next.js App Router.

It contains:

- Root layout
- Route pages
- Global styles
- Error boundaries
- Not-found page

### Component Organization

- `components/ui/`: Reusable low-level UI components.
- `components/shared/`: Components shared across multiple features.
- `features/`: Feature-specific components, logic, and modules.

### Shared Logic

- `hooks/`: Reusable React hooks.
- `lib/`: Utility functions and shared libraries.
- `types/`: Shared TypeScript definitions.

## 5. Styling and Design System

The project uses Tailwind CSS 4 and shadcn/ui.

Global design tokens are defined in `app/globals.css`.

The typography setup includes Geist and Vazirmatn to support Latin and Persian text.

The application should support both left-to-right (LTR) and right-to-left (RTL) layouts.

## 6. Code Quality

Biome is used for formatting, linting, and code checks.

Run the following command before committing changes:

```bash
npm run check
```

## 7. Environment Configuration

Environment variables are stored in `.env.local`.

Environment files must not be committed to version control.

## 8. Future Architecture Decisions

The following decisions are intentionally deferred:

- Authentication strategy
- Database and data access layer
- API architecture
- Internationalization and locale routing
- State management
- Testing strategy
- Deployment infrastructure
