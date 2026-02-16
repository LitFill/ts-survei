import { render, screen, fireEvent, waitFor, act } from '@testing-library/react'
import { describe, it, expect } from 'vitest'
import { SurveyFormProvider } from '@/components/forms/survey/survey-form-context'
import { SurveyStepper } from '@/components/forms/survey/survey-stepper'
import { z } from 'zod'
import React from 'react'

describe('SurveyStepper', () => {
  const Step1 = () => <div>Step 1 Content</div>
  const Step2 = () => <div>Step 2 Content</div>
  const steps = [
    { title: 'Step 1', component: Step1 },
    { title: 'Step 2', component: Step2 },
  ]

  it('renders current step content', () => {
    render(
      <SurveyFormProvider totalSteps={steps.length}>
        <SurveyStepper steps={steps} />
      </SurveyFormProvider>
    )

    expect(screen.getByText('Step 1 Content')).toBeDefined()
    expect(screen.queryByText('Step 2 Content')).toBeNull()
  })

  it('navigates between steps when valid or no schema', async () => {
    render(
      <SurveyFormProvider totalSteps={steps.length}>
        <SurveyStepper steps={steps} />
      </SurveyFormProvider>
    )

    const nextButton = screen.getByRole('button', { name: /next/i })
    await act(async () => {
      fireEvent.click(nextButton)
    })

    await waitFor(() => {
      expect(screen.getByText('Step 2 Content')).toBeDefined()
    })

    const backButton = screen.getByRole('button', { name: /back/i })
    await act(async () => {
      fireEvent.click(backButton)
    })

    await waitFor(() => {
      expect(screen.getByText('Step 1 Content')).toBeDefined()
    })
  })

  it('shows progress indicator', () => {
    render(
      <SurveyFormProvider totalSteps={steps.length}>
        <SurveyStepper steps={steps} />
      </SurveyFormProvider>
    )

    expect(screen.getByText(/step 1 of 2/i)).toBeDefined()
  })

  it('navigates between steps only if valid', async () => {
    const schema2 = z.object({ q1: z.string().min(1, 'Required') })
    const stepsWithSchema = [
      { title: 'Step 1', component: Step1, schema: schema2 },
      { title: 'Step 2', component: Step2 },
    ]

    render(
      <SurveyFormProvider totalSteps={stepsWithSchema.length}>
        <SurveyStepper steps={stepsWithSchema} />
      </SurveyFormProvider>
    )

    const nextButton = screen.getByRole('button', { name: /next/i })
    
    // Should not navigate because q1 is missing and required
    await act(async () => {
      fireEvent.click(nextButton)
    })
    
    await waitFor(() => {
      expect(screen.getByText('Step 1 Content')).toBeDefined()
    })
  })
})
