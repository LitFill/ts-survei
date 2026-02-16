import { pgTable, text, timestamp, uuid, jsonb, pgEnum, numeric, integer } from 'drizzle-orm/pg-core';
import { submissions } from './surveys';

export const lpjStatusEnum = pgEnum('lpj_status', ['pending', 'approved', 'rejected', 'flagged']);

export const lpjReports = pgTable('lpj_reports', {
  id: uuid('id').defaultRandom().primaryKey().notNull(),
  submissionId: uuid('submission_id')
    .references(() => submissions.id, { onDelete: 'cascade' })
    .unique()
    .notNull(),
  status: lpjStatusEnum('status').default('pending').notNull(),
  totalAmount: numeric('total_amount', { precision: 12, scale: 2 }).default('0').notNull(),
  notes: text('notes'),
  createdAt: timestamp('created_at', { withTimezone: true, mode: 'date' }).defaultNow().notNull(),
  updatedAt: timestamp('updated_at', { withTimezone: true, mode: 'date' }).defaultNow().notNull(),
});

export const attachments = pgTable('attachments', {
  id: uuid('id').defaultRandom().primaryKey().notNull(),
  lpjReportId: uuid('lpj_report_id')
    .references(() => lpjReports.id, { onDelete: 'cascade' })
    .notNull(),
  storagePath: text('storage_path').notNull(),
  fileName: text('file_name').notNull(),
  fileSize: integer('file_size').notNull(),
  contentType: text('content_type').notNull(),
  metadata: jsonb('metadata').default({}).notNull(), // To store transaction date, amount, category, etc.
  createdAt: timestamp('created_at', { withTimezone: true, mode: 'date' }).defaultNow().notNull(),
});

export type LpjReport = typeof lpjReports.$inferSelect;
export type NewLpjReport = typeof lpjReports.$inferInsert;
export type Attachment = typeof attachments.$inferSelect;
export type NewAttachment = typeof attachments.$inferInsert;
