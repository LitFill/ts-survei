'use client';

import React, { createContext, useContext, useState, useCallback } from 'react';

export type SurveyFormState = {
  currentStep: number;
  data: Record<string, any>;
  totalSteps: number;
  isComplete: boolean;
};

type SurveyFormContextType = SurveyFormState & {
  nextStep: () => void;
  prevStep: () => void;
  updateData: (newData: Record<string, any>) => void;
  setStep: (step: number) => void;
};

const SurveyFormContext = createContext<SurveyFormContextType | undefined>(undefined);

export function SurveyFormProvider({
  children,
  initialData = {},
  totalSteps,
}: {
  children: React.ReactNode;
  initialData?: Record<string, any>;
  totalSteps: number;
}) {
  const [currentStep, setCurrentStep] = useState(1);
  const [data, setData] = useState<Record<string, any>>(initialData);
  const [isComplete, setIsComplete] = useState(false);

  const nextStep = useCallback(() => {
    setCurrentStep((prev) => {
      if (prev < totalSteps) return prev + 1;
      return prev;
    });
  }, [totalSteps]);

  const prevStep = useCallback(() => {
    setCurrentStep((prev) => {
      if (prev > 1) return prev - 1;
      return prev;
    });
  }, []);

  const updateData = useCallback((newData: Record<string, any>) => {
    setData((prev) => ({ ...prev, ...newData }));
  }, []);

  const setStep = useCallback(
    (step: number) => {
      if (step >= 1 && step <= totalSteps) {
        setCurrentStep(step);
      }
    },
    [totalSteps]
  );

  return (
    <SurveyFormContext.Provider
      value={{
        currentStep,
        data,
        totalSteps,
        isComplete,
        nextStep,
        prevStep,
        updateData,
        setStep,
      }}
    >
      {children}
    </SurveyFormContext.Provider>
  );
}

export function useSurveyForm() {
  const context = useContext(SurveyFormContext);
  if (context === undefined) {
    throw new Error('useSurveyForm must be used within a SurveyFormProvider');
  }
  return context;
}
