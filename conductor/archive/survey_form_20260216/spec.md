# Specification - Multi-step Survey Form Implementation

## Overview
This track involves building the core multi-step survey submission engine. Leveraging React Hook Form, Zod, and our Supabase/Drizzle data layer, we will create a robust, paginated form experience that ensures data integrity through real-time validation and step-by-step persistence.

## Functional Requirements
- **Paginated Navigation:** Implement a clear "Next" and "Back" flow for survey steps.
- **Step-by-Step Persistence:** Automatically synchronize form data with the database (via server actions) whenever a user successfully completes a step.
- **Core Input Support:**
    - **Text Fields:** Support for short strings and multi-line descriptions.
    - **File/Photo Capture:** Seamlessly integrate Supabase Storage uploads for survey evidence.
- **Real-time Validation:** Utilize Zod schemas to provide instant, inline feedback for all form inputs.
- **Progress Indicator:** A visual indicator to show the user's current step and total survey length.

## Non-Functional Requirements
- **Performance:** Ensure no lag between step transitions, even with file uploads.
- **Resilience:** If a user loses connection, the step-by-step sync should allow them to resume exactly where they left off.
- **Accessibility:** All form elements must be keyboard-navigable and screen-reader friendly.

## Acceptance Criteria
- [ ] Working multi-step form component in `src/components/forms/survey/`.
- [ ] Successful step-by-step data persistence confirmed in the Supabase database.
- [ ] File uploads correctly stored in Supabase Storage and linked to the survey submission.
- [ ] Inline validation errors correctly displayed and preventing navigation to the next step.
- [ ] Comprehensive unit tests for form logic and validation.

## Out of Scope
- Complex conditional logic (e.g., "if Answer A, skip to Step 5") – to be added in future iterations.
- Final PDF generation of the survey result (covered in the LPJ track).
