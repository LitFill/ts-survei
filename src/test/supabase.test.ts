import { describe, it, expect } from 'vitest'
import { createClient } from '@/lib/supabase/client'
import { updateSession } from '@/lib/supabase/middleware'

describe('Supabase Client', () => {
  it('should be defined', () => {
    expect(createClient).toBeDefined()
  })
})

describe('Supabase Middleware', () => {
  it('updateSession should be defined', () => {
    expect(updateSession).toBeDefined()
  })
})
