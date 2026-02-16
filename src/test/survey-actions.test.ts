import { describe, it, expect, vi } from 'vitest'
import { saveSurveyStep } from '@/app/(dashboard)/surveys/actions'

// Mock Drizzle and Supabase
vi.mock('@/db', () => ({
  db: {
    insert: vi.fn(() => ({
      values: vi.fn(() => ({
        onConflictDoUpdate: vi.fn(() => ({
          returning: vi.fn().mockResolvedValue([{ id: 'test-id' }]),
        })),
      })),
    })),
  },
}))

const mockGetUser = vi.fn().mockResolvedValue({ data: { user: { id: 'user-id' } }, error: null })

vi.mock('@/lib/supabase/server', () => ({
  createClient: () => ({
    auth: {
      getUser: () => mockGetUser(),
    },
  }),
}))

vi.mock('next/cache', () => ({
  revalidatePath: vi.fn(),
}))

describe('saveSurveyStep action', () => {
  it('saves data to the database', async () => {
    mockGetUser.mockResolvedValueOnce({ data: { user: { id: 'user-id' } }, error: null })
    const result = await saveSurveyStep({
      surveyId: 'survey-id',
      answers: { q1: 'test' },
    })

    expect(result.success).toBe(true)
    expect(result.data).toBeDefined()
  })

  it('fails if user is not authenticated', async () => {
    mockGetUser.mockResolvedValueOnce({ data: { user: null }, error: null })

    const result = await saveSurveyStep({
      surveyId: 'survey-id',
      answers: { q1: 'test' },
    })

    expect(result.success).toBe(false)
    expect(result.error).toBe('Unauthorized')
  })
})
