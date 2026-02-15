# Initial Concept

Untuk membangun aplikasi yang "fully-vibecoded" (istilah kekinian untuk coding yang mengalir, cepat, menggunakan bantuan AI seperti Cursor/Windsurf, dan hasilnya aesthetic serta modern), kita butuh stack yang Developer Experience (DX)-nya tinggi, minim konfigurasi membosankan, dan ekosistem UI-nya sangat kuat.

Karena fokusnya adalah Survei dan LPJ (Laporan Pertanggung Jawaban), tantangan teknisnya adalah:
- Formulir Kompleks: Validasi data yang ketat.
- File Handling: Upload bukti transaksi/foto.
- Data Visualization: Dashboard hasil survei.
- PDF Generation: Cetak LPJ otomatis.

Berikut adalah rekomendasi "Ultimate Vibe Stack" 2024-2025:
- Framework: Next.js 15 (App Router)
- Language: TypeScript
- Database & Auth: Supabase
- ORM: Drizzle ORM
- Validation: Zod
- CSS: Tailwind CSS v4
- Component Library: shadcn/ui
- Animations: Framer Motion
- PDF: React-PDF
- File Upload: Supabase Storage / UploadThing

# Product Definition - Survei & LPJ Application

## Vision
A "fully-vibecoded" application designed to revolutionize the process of submitting surveys and Laporan Pertanggung Jawaban (LPJ). By leveraging the "Ultimate Vibe Stack," the application prioritizes a high-quality Developer Experience (DX) and a modern, professional user interface to make administrative tasks efficient and visually engaging.

## Target Users
- **Internal Organization Members/Staff:** Individuals responsible for submitting surveys and detailed LPJ reports.
- **Administrators/Supervisors:** Personnel who manage survey distribution and perform the review and approval/rejection of LPJ submissions.
- **External Stakeholders/Auditors:** Parties who require access to finalized, generated PDF reports for oversight and compliance.

## Primary Goals
- **Process Streamlining:** Simplify the submission of surveys and LPJ reports for staff through an intuitive interface.
- **Automated Document Generation:** Save time and eliminate manual errors by automatically generating professional PDF LPJ reports.
- **Data-Driven Decision Making:** Provide decision-makers with real-time visualization of survey results and reporting trends.

## Core Features
- **Interactive Multi-step Forms:** Utilize Framer Motion and React Hook Form to create a smooth, multi-step submission process that feels like a slideshow (similar to Typeform).
- **Automated PDF Engine:** A robust engine using React-PDF to design and generate official LPJ documents directly from submitted data.
- **LPJ Management System:** A streamlined interface for administrators to view submissions and update statuses (Approved/Rejected).
- **Robust Validation & Security:** Strict data validation using Zod and secure access control via Supabase Row Level Security (RLS).

## Visual Identity
- **Professional & Corporate:** The application will adopt a professional aesthetic characterized by muted tones, high information density where appropriate, and traditional yet modern data tables. This ensures the "vibecoded" speed and efficiency are balanced with a serious, reliable feel suitable for official reporting.
