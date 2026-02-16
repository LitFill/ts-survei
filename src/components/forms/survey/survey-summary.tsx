'use client';

import React from 'react';
import { useSurveyForm } from './survey-form-context';
import { Step } from './survey-stepper';
import { Separator } from '@/components/ui/separator';

export function SurveySummary({ steps }: { steps: Step[] }) {
  const { data } = useSurveyForm();

  // Filter out the summary step itself if it's in the list
  const dataSteps = steps.filter((step) => step.schema !== undefined);

  return (
    <div className="space-y-6">
      <p className="text-muted-foreground">
        Please review your responses before submitting the survey.
      </p>
      {dataSteps.map((step, index) => {
        const fieldNames = Object.keys(step.schema?.shape || {});
        return (
          <div key={index} className="space-y-3">
            <h3 className="font-semibold text-lg">{step.title}</h3>
            <div className="grid gap-2">
              {fieldNames.map((field) => (
                <div key={field} className="flex flex-col">
                  <span className="text-sm font-medium text-muted-foreground capitalize">
                    {field.replace(/([A-Z])/g, ' $1').trim()}
                  </span>
                  <span className="text-base break-all">
                    {data[field] ? (
                      typeof data[field] === 'string' && data[field].startsWith('http') ? (
                        <a
                          href={data[field]}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="text-primary underline"
                        >
                          {data[field]}
                        </a>
                      ) : (
                        data[field]
                      )
                    ) : (
                      <span className="italic text-muted-foreground">Not provided</span>
                    )}
                  </span>
                </div>
              ))}
            </div>
            {index < dataSteps.length - 1 && <Separator className="my-4" />}
          </div>
        );
      })}
    </div>
  );
}
