# Technology Stack - Survei & LPJ Application

## Core Framework & Language
- **Next.js 15 (App Router):** The foundation of the application, providing high performance with Server Components and a modern developer experience.
- **TypeScript:** Ensures type safety across the entire codebase, improving AI assistance and reducing runtime errors.

## Backend & Data Management
- **Supabase:** Used as the primary Backend-as-a-Service, providing:
    - **PostgreSQL Database:** Utilizing Row Level Security (RLS) for robust data isolation.
    - **Authentication:** For secure user sign-in (Email/Google).
    - **Supabase Storage:** For managing LPJ attachments and photo uploads.
- **Drizzle ORM:** A lightweight, type-safe ORM for interacting with the PostgreSQL database.
- **Zod:** For strict schema validation of survey data and LPJ reports.

## Frontend & UI
- **Tailwind CSS v4:** Utility-first CSS framework for rapid and flexible styling.
- **shadcn/ui:** A collection of accessible and customizable components for a professional UI.
- **Framer Motion:** For micro-interactions and smooth transitions between multi-step forms.
- **Lucide React:** Clean and consistent icon set.

## Specialized Functionalities
- **React-PDF (Client-side):** For generating professional LPJ documents directly in the browser, providing instant feedback to users.
- **React Hook Form:** For efficient management of complex, multi-step forms with built-in state handling.

## Testing & Quality Assurance
- **Vitest & React Testing Library:** A modern and fast testing suite for unit and component testing, ensuring high code quality and reliable "vibecoded" development.
