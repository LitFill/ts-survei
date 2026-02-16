'use client';

import React, { useState } from 'react';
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
import { createClient } from '@/lib/supabase/client';
import { Loader2, CheckCircle2, XCircle } from 'lucide-react';

interface FileQuestionProps {
  name: string;
  label: string;
  description?: string;
  bucket?: string;
}

export function FileQuestion({
  name,
  label,
  description,
  bucket = 'survey-attachments',
}: FileQuestionProps) {
  const { control, setValue } = useFormContext();
  const [uploading, setUploading] = useState(false);
  const [status, setStatus] = useState<'idle' | 'success' | 'error'>('idle');
  const [errorMessage, setErrorMessage] = useState<string | null>(null);
  const supabase = createClient();

  const handleFileChange = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;

    setUploading(true);
    setStatus('idle');
    setErrorMessage(null);

    try {
      if (!supabase) {
        throw new Error('Supabase client not initialized. Check your environment variables.');
      }

      const fileExt = file.name.split('.').pop();
      const fileName = `${Math.random().toString(36).substring(2)}.${fileExt}`;
      const filePath = `${fileName}`;

      const { error: uploadError } = await supabase.storage
        .from(bucket)
        .upload(filePath, file);

      if (uploadError) {
        throw uploadError;
      }

      const { data: { publicUrl } } = supabase.storage
        .from(bucket)
        .getPublicUrl(filePath);

      setValue(name, publicUrl, { shouldValidate: true });
      setStatus('success');
    } catch (error: any) {
      console.error('Error uploading file:', error);
      setStatus('error');
      setErrorMessage(error.message || 'Upload failed. Please try again.');
    } finally {
      setUploading(false);
    }
  };

  return (
    <FormField
      control={control}
      name={name}
      render={({ field: { value, onChange, onBlur, name: fieldName, ref } }) => (
        <FormItem>
          <FormLabel htmlFor={name}>{label}</FormLabel>
          <FormDescription>{description}</FormDescription>
          <FormControl>
            <div className="space-y-2">
              <Input
                id={name}
                type="file"
                ref={ref}
                name={fieldName}
                onBlur={onBlur}
                onChange={handleFileChange}
                disabled={uploading}
              />
              {value && typeof value === 'string' && (
                <p className="text-xs text-muted-foreground truncate">
                  Current file: <a href={value} target="_blank" rel="noopener noreferrer" className="underline">{value}</a>
                </p>
              )}
              {uploading && (
                <div className="flex items-center gap-2 text-sm text-muted-foreground">
                  <Loader2 className="w-4 h-4 animate-spin" />
                  Uploading...
                </div>
              )}
              {status === 'success' && (
                <div className="flex items-center gap-2 text-sm text-green-600">
                  <CheckCircle2 className="w-4 h-4" />
                  Upload complete!
                </div>
              )}
              {status === 'error' && (
                <div className="flex items-center gap-2 text-sm text-destructive">
                  <XCircle className="w-4 h-4" />
                  {errorMessage || 'Upload failed. Please try again.'}
                </div>
              )}
            </div>
          </FormControl>
          <FormMessage />
        </FormItem>
      )}
    />
  );
}
