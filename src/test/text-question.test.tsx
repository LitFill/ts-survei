import { render, screen, fireEvent, waitFor } from '@testing-library/react'
import { describe, it, expect } from 'vitest'
import { TextQuestion } from '@/components/forms/survey/questions/text-question'
import { SurveyFormProvider } from '@/components/forms/survey/survey-form-context'
import { useForm, FormProvider } from 'react-hook-form'
import { zodResolver } from '@hookform/resolvers/zod'
import { z } from 'zod'
import React from 'react'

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

describe('TextQuestion', () => {
  it('renders correctly', () => {
    const schema = z.object({ q1: z.string().optional() })
    render(
      <TestWrapper schema={schema}>
        <TextQuestion 
          name="q1" 
          label="What is your name?" 
          placeholder="Enter your name" 
        />
      </TestWrapper>
    )

    expect(screen.getByLabelText(/what is your name\?/i)).toBeDefined()
    expect(screen.getByPlaceholderText(/enter your name/i)).toBeDefined()
  })

  it('validates required fields', async () => {
    const schema = z.object({ q1: z.string().min(1, 'Required field') })
    render(
      <TestWrapper schema={schema}>
        <TextQuestion 
          name="q1" 
          label="What is your name?" 
        />
      </TestWrapper>
    )

    fireEvent.click(screen.getByRole('button', { name: /submit/i }))

    await waitFor(() => {
      expect(screen.getByText(/required field/i)).toBeDefined()
    })
  })

  it('renders as textarea when multiline is true', () => {
    const schema = z.object({ q1: z.string().optional() })
    render(
      <TestWrapper schema={schema}>
        <TextQuestion 
          name="q1" 
          label="Bio" 
          multiline
        />
      </TestWrapper>
    )

    const textarea = screen.getByLabelText(/bio/i)
    expect(textarea.tagName).toBe('TEXTAREA')
  })
})
