# Specification - Core Database Schema & Drizzle Integration

## Overview
This track focuses on establishing the core data layer for the Survei & LPJ application. We will define the database schema using Drizzle ORM, ensuring type safety and seamless integration with the Supabase PostgreSQL backend. The schema will support multi-step surveys, detailed LPJ reporting with transaction metadata, and robust file attachment tracking.

## Functional Requirements
- **User Profiles:** Create a `profiles` table to extend Supabase Auth data, storing user-specific application data.
- **Survey Management:**
    - Define a `surveys` table for metadata (title, description, status).
    - Use a mixed approach for questions: relational tables for core structure and `JSONB` for flexible question-specific configurations.
- **Submission & LPJ Linking:**
    - Create a `submissions` table to store staff responses to surveys.
    - Implement a `lpj_reports` table directly linked to specific survey submissions for automated reporting.
- **Attachment Tracking:**
    - Implement an `attachments` table for LPJ evidence (receipts, photos).
    - Track transaction metadata: date, amount, and expense category.
    - Include uploader context (user ID, timestamps) and verification status (pending, approved, flagged).

## Non-Functional Requirements
- **Type Safety:** All database entities must have corresponding TypeScript types generated via Drizzle.
- **Security:** Schema must be compatible with Supabase Row Level Security (RLS) to ensure data isolation.
- **Performance:** Optimized indexes for common queries (e.g., fetching reports by status or user).

## Acceptance Criteria
- [ ] Drizzle schema files defined in `src/db/schema/`.
- [ ] Database migration files generated via `drizzle-kit generate`.
- [ ] Successful connection and initial migration applied to the Supabase PostgreSQL instance.
- [ ] Exported TypeScript types for all tables available for use in the application.

## Out of Scope
- Implementation of the frontend UI for managing these entities (covered in future tracks).
- Advanced analytics or complex reporting queries (covered in the Dashboard track).
