'use client';

import React from 'react';
import { useFormContext } from 'react-hook-form';
import {
  FormField,
  FormItem,
  FormLabel,
  FormControl,
  FormMessage,
  FormDescription,
} from '@/components/ui/form';
import { Input } from '@/components/ui/input';
import { Textarea } from '@/components/ui/textarea';

interface TextQuestionProps {
  name: string;
  label: string;
  placeholder?: string;
  description?: string;
  multiline?: boolean;
}

export function TextQuestion({
  name,
  label,
  placeholder,
  description,
  multiline,
}: TextQuestionProps) {
  const { control } = useFormContext();

  return (
    <FormField
      control={control}
      name={name}
      render={({ field }) => (
        <FormItem>
          <FormLabel>{label}</FormLabel>
          <FormDescription>{description}</FormDescription>
          <FormControl>
            {multiline ? (
              <Textarea
                {...field}
                value={field.value ?? ''}
                placeholder={placeholder}
              />
            ) : (
              <Input
                {...field}
                value={field.value ?? ''}
                placeholder={placeholder}
              />
            )}
          </FormControl>
          <FormMessage />
        </FormItem>
      )}
    />
  );
}
