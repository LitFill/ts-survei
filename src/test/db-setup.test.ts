import { describe, it, expect } from 'vitest';

describe('Database Setup', () => {
  it('should export a database instance', async () => {
    // @ts-ignore - Module might not exist yet
    const { db } = await import('@/db');
    expect(db).toBeDefined();
  });
});
