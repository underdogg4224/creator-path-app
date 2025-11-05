'use client';

import React from 'react';
import { useForm } from 'react-hook-form';
import type { PathFormData } from '@/lib/types';
import { Input, Textarea, Button } from '@/components/ui';
import { validatePathForm } from '@/lib/validators';

export interface PathFormProps {
  initialData?: Partial<PathFormData>;
  onSubmit: (data: PathFormData) => void;
  onCancel?: () => void;
  submitLabel?: string;
}

export const PathForm: React.FC<PathFormProps> = ({
  initialData,
  onSubmit,
  onCancel,
  submitLabel = 'Create Path',
}) => {
  const {
    register,
    handleSubmit,
    formState: { errors, isSubmitting },
    setError,
  } = useForm<PathFormData>({
    defaultValues: initialData,
  });

  const onFormSubmit = async (data: PathFormData) => {
    const validationError = validatePathForm(data);
    if (validationError) {
      setError('root', { message: validationError });
      return;
    }
    onSubmit(data);
  };

  return (
    <form onSubmit={handleSubmit(onFormSubmit)} className="space-y-4">
      <Input
        label="Path Title"
        placeholder="e.g., My Research Journey"
        fullWidth
        error={errors.title?.message}
        {...register('title', { required: 'Title is required' })}
      />

      <Textarea
        label="Description"
        placeholder="Describe your creator path..."
        fullWidth
        rows={4}
        error={errors.description?.message}
        {...register('description', { required: 'Description is required' })}
      />

      {errors.root && (
        <div className="alert alert-error">
          <span>{errors.root.message}</span>
        </div>
      )}

      <div className="flex gap-2 justify-end">
        {onCancel && (
          <Button type="button" variant="ghost" onClick={onCancel}>
            Cancel
          </Button>
        )}
        <Button type="submit" loading={isSubmitting}>
          {submitLabel}
        </Button>
      </div>
    </form>
  );
};
