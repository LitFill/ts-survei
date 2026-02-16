# Specification - LPJ PDF Generation

## Overview
This track focuses on the implementation of a robust PDF generation engine for Laporan Pertanggung Jawaban (LPJ). We will implement a hybrid approach: using React-PDF for high-speed client-side previews and a server-side process for generating official, tamper-evident final documents. The report will aggregate survey submission data, itemized expenses, and uploaded evidence into a professional format suitable for auditing.

## Functional Requirements
- **Manual Trigger:** Users can initiate PDF generation via a dedicated "Download PDF" or "Preview LPJ" button.
- **Hybrid Generation Engine:**
    - **Client-side Preview:** Immediate PDF generation in the browser using React-PDF.
    - **Server-side Finalization:** Production of the "official" LPJ document on the server to ensure rendering consistency and support for archival.
- **Report Structure:**
    - **Header:** Professional organization branding and report title.
    - **Metadata:** Detailed information about the submitter and the submission timeline.
    - **Financials:** Tabular representation of itemized expenses including categories and total amounts.
    - **Visual Evidence:** An integrated gallery displaying uploaded receipt images and attachments.
    - **Audit Footer:** Clear indicators of verification status and placeholders for signatures.

## Non-Functional Requirements
- **Rendering Consistency:** The server-side generation must produce a pixel-perfect match to the client-side preview.
- **Security:** Ensure that only authorized users can trigger the generation of specific LPJ reports (enforced via Supabase RLS and server-side checks).
- **Accessibility:** Generated PDFs should follow basic tagging standards for screen readers where possible.

## Acceptance Criteria
- [ ] Working "Preview" button generating a client-side PDF.
- [ ] Working "Official Download" button triggering server-side generation.
- [ ] Correct data mapping from `lpj_reports`, `submissions`, and `attachments` tables to the PDF layout.
- [ ] Successful rendering of image attachments within the PDF document.
- [ ] Unit and integration tests for the PDF data mapping logic.

## Out of Scope
- Digital signature implementation (placeholder only).
- Batch generation of multiple LPJs at once.
- Automated emailing of PDFs to stakeholders.
