import { renderHook, act } from '@testing-library/react'
import { describe, it, expect, vi } from 'vitest'
import { SurveyFormProvider, useSurveyForm } from '@/components/forms/survey/survey-form-context'
import React from 'react'

describe('SurveyFormContext', () => {
  it('provides initial state', () => {
    const wrapper = ({ children }: { children: React.ReactNode }) => (
      <SurveyFormProvider initialData={{}} totalSteps={3}>
        {children}
      </SurveyFormProvider>
    )

    const { result } = renderHook(() => useSurveyForm(), { wrapper })

    expect(result.current.currentStep).toBe(1)
    expect(result.current.data).toEqual({})
    expect(result.current.isComplete).toBe(false)
  })

  it('allows moving to next and previous steps', () => {
    const wrapper = ({ children }: { children: React.ReactNode }) => (
      <SurveyFormProvider initialData={{}} totalSteps={3}>
        {children}
      </SurveyFormProvider>
    )

    const { result } = renderHook(() => useSurveyForm(), { wrapper })

    act(() => {
      result.current.nextStep()
    })
    expect(result.current.currentStep).toBe(2)

    act(() => {
      result.current.prevStep()
    })
    expect(result.current.currentStep).toBe(1)
  })

  it('allows updating form data', () => {
    const wrapper = ({ children }: { children: React.ReactNode }) => (
      <SurveyFormProvider initialData={{}} totalSteps={3}>
        {children}
      </SurveyFormProvider>
    )

    const { result } = renderHook(() => useSurveyForm(), { wrapper })

    act(() => {
      result.current.updateData({ q1: 'answer1' })
    })
    expect(result.current.data).toEqual({ q1: 'answer1' })
  })

  it('prevents going out of bounds', () => {
    const wrapper = ({ children }: { children: React.ReactNode }) => (
      <SurveyFormProvider initialData={{}} totalSteps={2}>
        {children}
      </SurveyFormProvider>
    )

    const { result } = renderHook(() => useSurveyForm(), { wrapper })

    act(() => {
      result.current.prevStep()
    })
    expect(result.current.currentStep).toBe(1)

    act(() => {
      result.current.nextStep()
      result.current.nextStep()
    })
    expect(result.current.currentStep).toBe(2)
  })

  it('allows jumping to a specific step', () => {
    const wrapper = ({ children }: { children: React.ReactNode }) => (
      <SurveyFormProvider initialData={{}} totalSteps={5}>
        {children}
      </SurveyFormProvider>
    )

    const { result } = renderHook(() => useSurveyForm(), { wrapper })

    act(() => {
      result.current.setStep(4)
    })
    expect(result.current.currentStep).toBe(4)

    act(() => {
      result.current.setStep(10) // Invalid
    })
    expect(result.current.currentStep).toBe(4)

    act(() => {
      result.current.setStep(0) // Invalid
    })
    expect(result.current.currentStep).toBe(4)
  })

  it('throws error when used outside of provider', () => {
    // Suppress console.error for this test as it's expected
    const consoleSpy = vi.spyOn(console, 'error').mockImplementation(() => {})

    expect(() => renderHook(() => useSurveyForm())).toThrow(
      'useSurveyForm must be used within a SurveyFormProvider'
    )

    consoleSpy.mockRestore()
  })
})
