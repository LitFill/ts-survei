'use client';

import React, { useMemo } from 'react';
import { useSurveyForm } from './survey-form-context';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardFooter, CardHeader, CardTitle } from '@/components/ui/card';
import { useForm, FormProvider } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { z } from 'zod';

export type Step = {
  title: string;
  component: React.ComponentType;
  schema?: z.ZodObject<any>;
};

export function SurveyStepper({ steps }: { steps: Step[] }) {
  const { currentStep, nextStep, prevStep, totalSteps, data, updateData } = useSurveyForm();
  const currentStepData = steps[currentStep - 1];
  const CurrentStepComponent = currentStepData.component;

  const methods = useForm({
    resolver: currentStepData.schema ? zodResolver(currentStepData.schema) : undefined,
    defaultValues: useMemo(() => {
      const defaults: Record<string, any> = { ...data };
      if (currentStepData.schema) {
        // Extract field names from schema to initialize with empty strings if missing
        const shape = (currentStepData.schema as z.ZodObject<any>).shape;
        Object.keys(shape).forEach((key) => {
          if (defaults[key] === undefined) {
            defaults[key] = '';
          }
        });
      }
      return defaults;
    }, [data, currentStepData.schema]),
    values: data,
  });

  const onNext = async () => {
    const isValid = await methods.trigger();
    if (isValid) {
      updateData(methods.getValues());
      nextStep();
    }
  };

  return (
    <Card className="w-full max-w-2xl mx-auto">
      <CardHeader>
        <div className="flex justify-between items-center mb-2">
          <span className="text-sm text-muted-foreground">
            Step {currentStep} of {totalSteps}
          </span>
          <div className="w-full max-w-[200px] h-2 bg-secondary rounded-full ml-4 overflow-hidden">
            <div
              className="h-full bg-primary transition-all duration-300"
              style={{ width: `${(currentStep / totalSteps) * 100}%` }}
            />
          </div>
        </div>
        <CardTitle>{currentStepData.title}</CardTitle>
      </CardHeader>
      <CardContent className="min-h-[300px]">
        <FormProvider {...methods}>
          <form id="survey-step-form" onSubmit={methods.handleSubmit(onNext)}>
            <CurrentStepComponent />
          </form>
        </FormProvider>
      </CardContent>
      <CardFooter className="flex justify-between">
        <Button variant="outline" onClick={prevStep} disabled={currentStep === 1}>
          Back
        </Button>
        {currentStep === totalSteps ? (
          <Button onClick={methods.handleSubmit(onNext)}>Finish</Button>
        ) : (
          <Button onClick={onNext}>Next</Button>
        )}
      </CardFooter>
    </Card>
  );
}
