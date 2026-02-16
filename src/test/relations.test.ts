import { describe, it, expect } from 'vitest';
import { surveys, submissions } from '@/db/schema/surveys';
import { profiles } from '@/db/schema/profiles';
import * as relations from '@/db/schema/relations';

describe('Database Relations', () => {
  it('should have relations defined', () => {
    expect(relations).toBeDefined();
  });
});
