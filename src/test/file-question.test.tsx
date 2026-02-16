import { render, screen, fireEvent, waitFor } from '@testing-library/react'
import { describe, it, expect, vi } from 'vitest'
import { FileQuestion } from '@/components/forms/survey/questions/file-question'
import { SurveyFormProvider } from '@/components/forms/survey/survey-form-context'
import { useForm, FormProvider } from 'react-hook-form'
import { zodResolver } from '@hookform/resolvers/zod'
import { z } from 'zod'
import React from 'react'

// Mock Supabase
vi.mock('@/lib/supabase/client', () => ({
  createClient: () => ({
    storage: {
      from: () => ({
        upload: vi.fn().mockResolvedValue({ data: { path: 'test-path' }, error: null }),
        getPublicUrl: () => ({ data: { publicUrl: 'https://example.com/test-path' } }),
      }),
    },
  }),
}))

const TestWrapper = ({ children, schema, defaultValues = { q1: '' } }: any) => {
  const methods = useForm({
    resolver: zodResolver(schema),
    defaultValues,
  })
  return (
    <SurveyFormProvider totalSteps={1}>
      <FormProvider {...methods}>
        <form onSubmit={methods.handleSubmit(() => {})}>
          {children}
          <button type="submit">Submit</button>
        </form>
      </FormProvider>
    </SurveyFormProvider>
  )
}

describe('FileQuestion', () => {
  it('renders correctly', () => {
    const schema = z.object({ q1: z.string().optional() })
    render(
      <TestWrapper schema={schema}>
        <FileQuestion 
          name="q1" 
          label="Upload your receipt" 
        />
      </TestWrapper>
    )

    expect(screen.getByLabelText(/upload your receipt/i)).toBeDefined()
  })

  it('handles file selection and upload', async () => {
    const schema = z.object({ q1: z.string().min(1) })
    render(
      <TestWrapper schema={schema}>
        <FileQuestion 
          name="q1" 
          label="Upload your receipt" 
        />
      </TestWrapper>
    )

    const input = screen.getByLabelText(/upload your receipt/i)
    const file = new File(['hello'], 'hello.png', { type: 'image/png' })
    
    fireEvent.change(input, { target: { files: [file] } })

    await waitFor(() => {
      expect(screen.getByText(/upload complete/i)).toBeDefined()
    })
  })
})
