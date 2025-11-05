'use client';

import React from 'react';
import { useForm } from 'react-hook-form';
import type { NodeFormData, NodeType } from '@/lib/types';
import { Input, Textarea, Button } from '@/components/ui';
import { validateNodeForm } from '@/lib/validators';

export interface NodeFormProps {
  initialData?: Partial<NodeFormData>;
  onSubmit: (data: NodeFormData) => void;
  onCancel?: () => void;
  submitLabel?: string;
}

export const NodeForm: React.FC<NodeFormProps> = ({
  initialData,
  onSubmit,
  onCancel,
  submitLabel = 'Add Node',
}) => {
  const {
    register,
    handleSubmit,
    formState: { errors, isSubmitting },
    setError,
  } = useForm<NodeFormData>({
    defaultValues: initialData,
  });

  const onFormSubmit = async (data: NodeFormData) => {
    const validationError = validateNodeForm(data);
    if (validationError) {
      setError('root', { message: validationError });
      return;
    }
    onSubmit(data);
  };

  return (
    <form onSubmit={handleSubmit(onFormSubmit)} className="space-y-4">
      <Input
        label="Node Title"
        placeholder="e.g., Complete first draft"
        fullWidth
        error={errors.title?.message}
        {...register('title', { required: 'Title is required' })}
      />

      <Textarea
        label="Description"
        placeholder="Describe this milestone..."
        fullWidth
        rows={3}
        error={errors.description?.message}
        {...register('description', { required: 'Description is required' })}
      />

      <div className="form-control">
        <label className="label">
          <span className="label-text">Node Type</span>
        </label>
        <select
          className="select select-bordered w-full"
          {...register('type', { required: 'Type is required' })}
        >
          <option value="milestone">Milestone</option>
          <option value="goal">Goal</option>
          <option value="insight">Insight</option>
          <option value="blocker">Blocker</option>
          <option value="achievement">Achievement</option>
        </select>
        {errors.type && (
          <label className="label">
            <span className="label-text-alt text-error">{errors.type.message}</span>
          </label>
        )}
      </div>

      <Input
        label="Date (optional)"
        type="date"
        fullWidth
        {...register('date')}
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
