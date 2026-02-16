import { describe, it, expect } from 'vitest';
import { profiles } from '@/db/schema/profiles';
import { getTableName, getTableColumns } from 'drizzle-orm';

describe('Profiles Schema', () => {
  it('should have the correct table name', () => {
    expect(getTableName(profiles)).toBe('profiles');
  });

  it('should have the required columns', () => {
    const columns = getTableColumns(profiles);
    expect(columns.id).toBeDefined();
    expect(columns.updatedAt).toBeDefined();
    expect(columns.fullName).toBeDefined();
    expect(columns.avatarUrl).toBeDefined();
  });
});
