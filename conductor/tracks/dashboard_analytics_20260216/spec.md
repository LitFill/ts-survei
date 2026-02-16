# Specification - Dashboard Analytics

## Overview
This track focuses on the implementation of a real-time analytics dashboard for both Administrators and Staff. The dashboard will aggregate data from survey submissions, LPJ reports, and financial metadata to provide actionable insights into organizational activity and reporting efficiency. We will prioritize high-level status overviews, participation tracking, and historical expenditure trends.

## Functional Requirements
- **Role-Based Views:**
    - **Admin View:** Full access to cross-organizational data, including global LPJ status counts and member-wide participation rates.
    - **Staff View:** A personalized dashboard focusing on individual survey completion status and the progress of their own LPJ submissions.
- **Key Visualizations:**
    - **LPJ Status Breakdown:** A visual chart (Pie/Bar) categorizing LPJs into Pending, Approved, Rejected, and Flagged.
    - **Survey Participation Rate:** A metric showing the percentage of the target audience that has completed active surveys.
    - **Expense Trends Over Time:** A line chart displaying total expenditure trends over the last 30 days (default view).
    - **Recent Activity Feed:** A chronological list of recent submissions and status updates.
- **Default Time Range:** Initial dashboard view will default to data from the "Last 30 Days."

## Non-Functional Requirements
- **Real-time Performance:** Aggregate queries must be optimized using database indexes or materialized views to ensure the dashboard loads in under 2 seconds.
- **Data Isolation:** Enforce strict role-based access control (RBAC) via Supabase RLS to ensure staff only see their own data.
- **Responsiveness:** The dashboard must be fully responsive, providing a clear layout on both desktop and mobile devices.

## Acceptance Criteria
- [ ] Working dashboard page at `/dashboard`.
- [ ] Correct role-based data filtering based on the logged-in user.
- [ ] Accurate rendering of the LPJ status chart and participation metrics.
- [ ] Functional activity feed showing live updates from the database.
- [ ] Unit and integration tests for data aggregation functions.

## Out of Scope
- Detailed drill-down into specific member survey answers (handled via the Survey Management track).
- Exporting dashboard data to CSV or Excel.
- Custom report builder for ad-hoc queries.
