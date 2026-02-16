# Implementation Plan - LPJ PDF Generation

## Phase 1: React-PDF Layout & Client-side Preview
- [ ] Task: Scaffold the React-PDF template and basic document structure.
    - [ ] Write tests for the PDF document component shell.
    - [ ] Create `src/components/pdf/lpj-document.tsx` using React-PDF.
- [ ] Task: Implement Organization Header and Metadata sections.
    - [ ] Define the layout for branding and submission info.
    - [ ] Add static data placeholders for initial layout verification.
- [ ] Task: Implement Itemized Expense Table and Audit Footer layout.
    - [ ] Design the tabular data structure for financials.
    - [ ] Add the verification footer with signature placeholders.
- [ ] Task: Create the client-side "Preview" component.
    - [ ] Implement `src/components/pdf/lpj-preview-button.tsx`.
    - [ ] Use `PDFDownloadLink` or `PDFViewer` for immediate user feedback.
- [ ] Task: Conductor - User Manual Verification 'Phase 1: React-PDF Layout & Client-side Preview' (Protocol in workflow.md)

## Phase 2: Data Integration & Evidence Gallery
- [ ] Task: Implement data fetching and mapping logic for the PDF.
    - [ ] Write integration tests for aggregating data from `submissions`, `lpj_reports`, and `attachments`.
    - [ ] Create a utility to map raw DB records to the PDF document props.
- [ ] Task: Develop the Evidence Gallery for image attachments.
    - [ ] Implement logic to render Supabase Storage images within the PDF.
    - [ ] Ensure proper aspect ratio and scaling for various receipt sizes.
- [ ] Task: Conductor - User Manual Verification 'Phase 2: Data Integration & Evidence Gallery' (Protocol in workflow.md)

## Phase 3: Server-side Generation & Finalization
- [ ] Task: Setup a server-side route handler for PDF generation.
    - [ ] Create `src/app/api/pdf/[id]/route.ts` to generate PDFs on the server.
    - [ ] Use `@react-pdf/renderer`'s `renderToStream` or `renderToFile` for server execution.
- [ ] Task: Implement security and access control for PDF downloads.
    - [ ] Add Supabase Auth checks to ensure only owners or admins can generate the report.
    - [ ] Validate that the server-side output matches the client-side preview.
- [ ] Task: Add the "Official Download" button to the UI.
    - [ ] Integrate the server-side trigger into the survey dashboard.
- [ ] Task: Conductor - User Manual Verification 'Phase 3: Server-side Generation & Finalization' (Protocol in workflow.md)
