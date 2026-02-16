import { render, screen, fireEvent } from '@testing-library/react'
import { describe, it, expect } from 'vitest'
import { SurveyFormProvider } from '@/components/forms/survey/survey-form-context'
import { SurveyStepper } from '@/components/forms/survey/survey-stepper'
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

  it('navigates between steps', () => {
    render(
      <SurveyFormProvider totalSteps={steps.length}>
        <SurveyStepper steps={steps} />
      </SurveyFormProvider>
    )

    const nextButton = screen.getByRole('button', { name: /next/i })
    fireEvent.click(nextButton)

    expect(screen.getByText('Step 2 Content')).toBeDefined()
    expect(screen.queryByText('Step 1 Content')).toBeNull()

    const backButton = screen.getByRole('button', { name: /back/i })
    fireEvent.click(backButton)

    expect(screen.getByText('Step 1 Content')).toBeDefined()
  })

  it('shows progress indicator', () => {
    render(
      <SurveyFormProvider totalSteps={steps.length}>
        <SurveyStepper steps={steps} />
      </SurveyFormProvider>
    )

    expect(screen.getByText(/step 1 of 2/i)).toBeDefined()
  })
})
