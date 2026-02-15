# Product Guidelines - Survei & LPJ Application

## Prose and Messaging Tone
- **Formal & Authoritative:** The application will use precise, professional language. This tone is essential for maintaining trust and credibility with administrators and external auditors who rely on the reports for official compliance. Avoid slang or overly casual phrasing.

## Design Principles
- **Clarity & Hierarchy:** Information must be organized logically with clear headings and a strong visual hierarchy. This prevents users from feeling overwhelmed by the high density of information in complex LPJ reports.
- **Efficiency:** The interface should prioritize quick actions. Critical buttons like "Approve," "Reject," or "Next Step" must be prominent and easily accessible to streamline the administrative workflow.
- **Consistency:** By adhering to standardized shadcn/ui components and consistent layouts, the application will provide a predictable and reliable experience across all modules (Survey, LPJ, Dashboard).

## User Feedback and Error Handling
- **Explicit & Descriptive Error States:** When validation fails (e.g., Zod schema errors), the application must provide clear, actionable feedback explaining exactly what went wrong and how the user can resolve the issue.
- **Visual Confirmation:** Use loading indicators and subtle success animations (via Framer Motion) to acknowledge user actions and provide a sense of "vibey" responsiveness without being distracting.

## Accessibility (a11y)
- **Semantic HTML:** The application will be built using proper semantic HTML elements to ensure full compatibility with screen readers and other assistive technologies.
- **Color Contrast:** All text and critical UI elements will maintain high contrast ratios to ensure maximum readability for all users, regardless of visual ability.

## Help and Documentation
- **Inline Tooltips:** To maintain a clean and efficient "vibecoded" interface, brief explanations for complex fields or specific reporting requirements will be provided through inline tooltips. This offers immediate assistance without cluttering the main UI.
