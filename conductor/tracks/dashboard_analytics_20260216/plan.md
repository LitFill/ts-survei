# Implementation Plan - Dashboard Analytics

## Phase 1: Data Aggregation & Server-side Logic
- [ ] Task: Define data aggregation utilities for dashboard metrics.
    - [ ] Write tests for aggregating LPJ statuses and participation rates.
    - [ ] Create `src/lib/dashboard/metrics.ts` to handle complex SQL queries via Drizzle.
- [ ] Task: Implement role-based data fetching logic.
    - [ ] Integrate Supabase Auth to differentiate between Admin and Staff queries.
    - [ ] Ensure proper RLS filtering is applied to all aggregation results.
- [ ] Task: Conductor - User Manual Verification 'Phase 1: Data Aggregation & Server-side Logic' (Protocol in workflow.md)

## Phase 2: Core Visualizations & Activity Feed
- [ ] Task: Build the Metric Cards and Participation Indicator.
    - [ ] Create reusable shadcn/ui-based metric cards for key numbers.
    - [ ] Implement the Participation Rate gauge/percentage component.
- [ ] Task: Implement the LPJ Status Chart and Expense Trends.
    - [ ] Integrate a charting library (e.g., Recharts or Chart.js) compatible with Tailwind CSS v4.
    - [ ] Map aggregated data to Pie and Line chart formats.
- [ ] Task: Create the Recent Activity Feed component.
    - [ ] Implement a scrollable feed that lists the latest 5-10 database events.
- [ ] Task: Conductor - User Manual Verification 'Phase 2: Core Visualizations & Activity Feed' (Protocol in workflow.md)

## Phase 3: Dashboard Layout & Integration
- [ ] Task: Assemble the Dashboard Page layout.
    - [ ] Create `src/app/(dashboard)/dashboard/page.tsx` with a responsive grid structure.
    - [ ] Implement conditional rendering for Admin vs. Staff dashboard sections.
- [ ] Task: Optimize for performance and mobile responsiveness.
    - [ ] Add database indexes for frequently aggregated columns (e.g., `status`, `created_at`).
    - [ ] Verify that charts and feeds resize correctly on mobile devices.
- [ ] Task: Conductor - User Manual Verification 'Phase 3: Dashboard Layout & Integration' (Protocol in workflow.md)
