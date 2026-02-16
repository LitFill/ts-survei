import { render, screen } from '@testing-library/react'
import { describe, it, expect } from 'vitest'
import { SurveySummary } from '@/components/forms/survey/survey-summary'
import { SurveyFormProvider } from '@/components/forms/survey/survey-form-context'
import { z } from 'zod'
import React from 'react'

describe('SurveySummary', () => {
  const steps = [
    { 
      title: 'Step 1', 
      component: () => null, 
      schema: z.object({
        name: z.string(),
        bio: z.string(),
      })
    },
    { 
      title: 'Step 2', 
      component: () => null, 
      schema: z.object({
        receipt: z.string(),
      })
    },
  ]

  it('renders all questions and answers', () => {
    const initialData = {
      name: 'John Doe',
      bio: 'Software Engineer',
      receipt: 'https://example.com/receipt.png'
    }

    render(
      <SurveyFormProvider initialData={initialData} totalSteps={steps.length}>
        <SurveySummary steps={steps} />
      </SurveyFormProvider>
    )

    expect(screen.getByText(/john doe/i)).toBeDefined()
    expect(screen.getByText(/software engineer/i)).toBeDefined()
    expect(screen.getByText(/https:\/\/example.com\/receipt.png/i)).toBeDefined()
  })
})
