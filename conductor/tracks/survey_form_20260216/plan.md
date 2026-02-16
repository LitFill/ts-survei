# Implementation Plan - Multi-step Survey Form Implementation

## Phase 1: Form Engine & Base Layout [checkpoint: 82e4055]
- [x] Task: Create the survey form store and context to manage multi-step state. (5c85298)
    - [ ] Define the `SurveyFormState` type.
    - [ ] Implement a provider to share state across steps.
- [x] Task: Build the `SurveyStepper` layout component. (1e1db02)
    - [ ] Implement paginated "Next" and "Back" navigation logic.
    - [ ] Create a visual progress indicator component.
- [ ] Task: Conductor - User Manual Verification 'Phase 1: Form Engine & Base Layout' (Protocol in workflow.md)

## Phase 2: Dynamic Inputs & Validation [checkpoint: 97bd4b0]
- [x] Task: Implement text-based question components (Short Text, Paragraph). (5f30004)
    - [ ] Write tests for Zod validation of text inputs.
    - [ ] Create reusable shadcn/ui-based form fields.
- [x] Task: Integrate file upload component with Supabase Storage. (ec4d49c)
    - [ ] Implement the `FileUploader` component with progress feedback.
    - [ ] Write tests for successful upload and link generation.
- [ ] Task: Conductor - User Manual Verification 'Phase 2: Dynamic Inputs & Validation' (Protocol in workflow.md)

## Phase 3: Step-by-Step Persistence [checkpoint: 0aaf5b5]
- [x] Task: Implement server actions for incremental survey saving. (35fabd4)
    - [ ] Create `saveSurveyStep` action in `src/app/(dashboard)/surveys/actions.ts`.
    - [ ] Ensure the action updates the `submissions` table in PostgreSQL via Drizzle.
- [x] Task: Finalize the submission review and completion screen. (b4f49a3)
    - [ ] Implement a "Summary" step for final verification before closing the survey.
- [ ] Task: Conductor - User Manual Verification 'Phase 3: Step-by-Step Persistence' (Protocol in workflow.md)

## Phase: Review Fixes
- [x] Task: Apply review suggestions (a86e82b)
