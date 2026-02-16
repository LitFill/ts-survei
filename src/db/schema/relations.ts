import { relations } from 'drizzle-orm';
import { profiles } from './profiles';
import { surveys, submissions } from './surveys';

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
}));
