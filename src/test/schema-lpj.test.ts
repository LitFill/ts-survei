import { describe, it, expect } from 'vitest';
import { lpjReports, attachments } from '@/db/schema/lpj';
import { getTableName, getTableColumns } from 'drizzle-orm';

describe('LPJ Reports Schema', () => {
  it('should have the correct table name', () => {
    expect(getTableName(lpjReports)).toBe('lpj_reports');
  });

  it('should have the required columns', () => {
    const columns = getTableColumns(lpjReports);
    expect(columns.id).toBeDefined();
    expect(columns.submissionId).toBeDefined();
    expect(columns.status).toBeDefined();
    expect(columns.totalAmount).toBeDefined();
    expect(columns.createdAt).toBeDefined();
  });
});

describe('Attachments Schema', () => {
  it('should have the correct table name', () => {
    expect(getTableName(attachments)).toBe('attachments');
  });

  it('should have the required columns', () => {
    const columns = getTableColumns(attachments);
    expect(columns.id).toBeDefined();
    expect(columns.lpjReportId).toBeDefined();
    expect(columns.storagePath).toBeDefined();
    expect(columns.fileName).toBeDefined();
    expect(columns.fileSize).toBeDefined();
    expect(columns.contentType).toBeDefined();
    expect(columns.metadata).toBeDefined();
    expect(columns.createdAt).toBeDefined();
  });
});
