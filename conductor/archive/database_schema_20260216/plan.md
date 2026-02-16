# Implementation Plan - Core Database Schema & Drizzle Integration

## Phase 1: Drizzle Setup & Base Schema [checkpoint: dd72bb8]
- [x] Task: Configure Drizzle Kit and establish connection to Supabase PostgreSQL. (f066428)
    - [ ] Create `drizzle.config.ts`.
    - [ ] Set up database connection utility in `src/db/index.ts`.
- [x] Task: Implement the `profiles` table schema. (bbc8879)
    - [ ] Write failing test to verify profile schema structure.
    - [ ] Define the table and export types in `src/db/schema/profiles.ts`.
- [ ] Task: Conductor - User Manual Verification 'Phase 1: Drizzle Setup & Base Schema' (Protocol in workflow.md)

## Phase 2: Survey & Submission Layer [checkpoint: b38a3c0]
- [x] Task: Implement `surveys` and `submissions` table schemas. (795806d)
    - [ ] Write tests for survey configuration and submission links.
    - [ ] Define tables with a mix of relational and JSONB columns in `src/db/schema/surveys.ts`.
- [x] Task: Define database relations using Drizzle `relations` API. (7055900)
    - [ ] Create `src/db/schema/relations.ts` to link surveys and submissions.
- [ ] Task: Conductor - User Manual Verification 'Phase 2: Survey & Submission Layer' (Protocol in workflow.md)

## Phase 3: LPJ Reporting & Attachments [checkpoint: 82e3cee]
- [x] Task: Implement `lpj_reports` and `attachments` table schemas. (87b0c1b)
    - [ ] Write tests for LPJ report creation and attachment metadata.
    - [ ] Define tables in `src/db/schema/lpj.ts`, including transaction fields.
- [x] Task: Generate and apply initial database migrations. (a1ec2df)
    - [ ] Run `drizzle-kit generate`.
    - [ ] Run `drizzle-kit push` or `migrate` to update the Supabase instance.
- [ ] Task: Conductor - User Manual Verification 'Phase 3: LPJ Reporting & Attachments' (Protocol in workflow.md)

## Phase: Review Fixes
- [x] Task: Apply review suggestions (f6de160)
