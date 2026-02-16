'use client';

import React from 'react';
import { useSurveyForm } from './survey-form-context';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardFooter, CardHeader, CardTitle } from '@/components/ui/card';

export type Step = {
  title: string;
  component: React.ComponentType;
};

export function SurveyStepper({ steps }: { steps: Step[] }) {
  const { currentStep, nextStep, prevStep, totalSteps } = useSurveyForm();
  const CurrentStepComponent = steps[currentStep - 1].component;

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
        <CardTitle>{steps[currentStep - 1].title}</CardTitle>
      </CardHeader>
      <CardContent className="min-h-[300px]">
        <CurrentStepComponent />
      </CardContent>
      <CardFooter className="flex justify-between">
        <Button variant="outline" onClick={prevStep} disabled={currentStep === 1}>
          Back
        </Button>
        <Button onClick={nextStep} disabled={currentStep === totalSteps}>
          {currentStep === totalSteps ? 'Finish' : 'Next'}
        </Button>
      </CardFooter>
    </Card>
  );
}
