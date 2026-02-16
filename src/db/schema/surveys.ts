import { pgTable, text, timestamp, uuid, jsonb, pgEnum, uniqueIndex } from 'drizzle-orm/pg-core';
import { profiles } from './profiles';

export const surveyStatusEnum = pgEnum('survey_status', ['draft', 'published', 'closed']);

export const surveys = pgTable('surveys', {
  id: uuid('id').defaultRandom().primaryKey().notNull(),
  title: text('title').notNull(),
  description: text('description'),
  status: surveyStatusEnum('status').default('draft').notNull(),
  config: jsonb('config').default({}).notNull(), // Flexible question configuration
  createdAt: timestamp('created_at', { withTimezone: true, mode: 'date' }).defaultNow().notNull(),
  updatedAt: timestamp('updated_at', { withTimezone: true, mode: 'date' }).defaultNow().notNull(),
});

export const submissions = pgTable('submissions', {
  id: uuid('id').defaultRandom().primaryKey().notNull(),
  surveyId: uuid('survey_id')
    .references(() => surveys.id, { onDelete: 'cascade' })
    .notNull(),
  userId: uuid('user_id')
    .references(() => profiles.id, { onDelete: 'cascade' })
    .notNull(),
  answers: jsonb('answers').default({}).notNull(),
  createdAt: timestamp('created_at', { withTimezone: true, mode: 'date' }).defaultNow().notNull(),
}, (table) => {
  return {
    surveyUserIdx: uniqueIndex('survey_user_idx').on(table.surveyId, table.userId),
  };
});

export type Survey = typeof surveys.$inferSelect;
export type NewSurvey = typeof surveys.$inferInsert;
export type Submission = typeof submissions.$inferSelect;
export type NewSubmission = typeof submissions.$inferInsert;
