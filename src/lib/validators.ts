/**
 * Form validation utilities
 */

import type { PathFormData, NodeFormData } from './types';

/**
 * Validate path form data
 */
export const validatePathForm = (data: PathFormData): string | null => {
  if (!data.title || data.title.trim().length === 0) {
    return 'Title is required';
  }

  if (data.title.length > 100) {
    return 'Title must be less than 100 characters';
  }

  if (!data.description || data.description.trim().length === 0) {
    return 'Description is required';
  }

  if (data.description.length > 1000) {
    return 'Description must be less than 1000 characters';
  }

  return null;
};

/**
 * Validate node form data
 */
export const validateNodeForm = (data: NodeFormData): string | null => {
  if (!data.title || data.title.trim().length === 0) {
    return 'Title is required';
  }

  if (data.title.length > 100) {
    return 'Title must be less than 100 characters';
  }

  if (!data.description || data.description.trim().length === 0) {
    return 'Description is required';
  }

  if (data.description.length > 500) {
    return 'Description must be less than 500 characters';
  }

  if (!data.type) {
    return 'Node type is required';
  }

  return null;
};

/**
 * Sanitize string input
 */
export const sanitizeString = (input: string): string => {
  return input.trim().replace(/[<>]/g, '');
};

/**
 * Validate email format
 */
export const validateEmail = (email: string): boolean => {
  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  return emailRegex.test(email);
};

/**
 * Validate URL format
 */
export const validateUrl = (url: string): boolean => {
  try {
    new URL(url);
    return true;
  } catch {
    return false;
  }
};

/**
 * Validate date is not in the past (optional for future goals)
 */
export const isDateFuture = (date: Date): boolean => {
  return date.getTime() > Date.now();
};

/**
 * Generate a unique ID
 */
export const generateId = (): string => {
  return `${Date.now()}-${Math.random().toString(36).substr(2, 9)}`;
};
