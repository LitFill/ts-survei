import { relations } from 'drizzle-orm';
import { profiles } from './profiles';
import { surveys, submissions } from './surveys';
import { lpjReports, attachments } from './lpj';

export const profilesRelations = relations(profiles, ({ many }) => ({
  submissions: many(submissions),
}));

export const surveysRelations = relations(surveys, ({ many }) => ({
  submissions: many(submissions),
}));

export const submissionsRelations = relations(submissions, ({ one }) => ({
  survey: one(surveys, {
    fields: [submissions.surveyId],
    references: [surveys.id],
  }),
  user: one(profiles, {
    fields: [submissions.userId],
    references: [profiles.id],
  }),
  lpjReport: one(lpjReports, {
    fields: [submissions.id],
    references: [lpjReports.submissionId],
  }),
}));

export const lpjReportsRelations = relations(lpjReports, ({ one, many }) => ({
  submission: one(submissions, {
    fields: [lpjReports.submissionId],
    references: [submissions.id],
  }),
  attachments: many(attachments),
}));

export const attachmentsRelations = relations(attachments, ({ one }) => ({
  lpjReport: one(lpjReports, {
    fields: [attachments.lpjReportId],
    references: [lpjReports.id],
  }),
}));
