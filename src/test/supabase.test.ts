import { describe, it, expect } from 'vitest'
import { createClient } from '@/lib/supabase/client'

describe('Supabase Client', () => {
  it('should be defined', () => {
    expect(createClient).toBeDefined()
  })
})
