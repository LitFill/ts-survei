import { describe, it, expect } from 'vitest';
import { surveys, submissions } from '@/db/schema/surveys';
import { getTableName, getTableColumns } from 'drizzle-orm';

describe('Surveys Schema', () => {
  it('should have the correct table name', () => {
    expect(getTableName(surveys)).toBe('surveys');
  });

  it('should have the required columns', () => {
    const columns = getTableColumns(surveys);
    expect(columns.id).toBeDefined();
    expect(columns.title).toBeDefined();
    expect(columns.description).toBeDefined();
    expect(columns.status).toBeDefined();
    expect(columns.config).toBeDefined();
    expect(columns.createdAt).toBeDefined();
  });
});

describe('Submissions Schema', () => {
  it('should have the correct table name', () => {
    expect(getTableName(submissions)).toBe('submissions');
  });

  it('should have the required columns', () => {
    const columns = getTableColumns(submissions);
    expect(columns.id).toBeDefined();
    expect(columns.surveyId).toBeDefined();
    expect(columns.userId).toBeDefined();
    expect(columns.answers).toBeDefined();
    expect(columns.createdAt).toBeDefined();
  });
});
