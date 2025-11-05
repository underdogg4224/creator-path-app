'use client';

import React from 'react';
import { useAnimateOnMount } from '@/hooks/useAnimations';
import type { AnimationConfig } from '@/lib/types';

export interface FadeInProps {
  children: React.ReactNode;
  delay?: number;
  duration?: number;
  className?: string;
}

export const FadeIn: React.FC<FadeInProps> = ({
  children,
  delay = 0,
  duration = 600,
  className = '',
}) => {
  const config: Partial<AnimationConfig> = { delay, duration };
  const ref = useAnimateOnMount('fadeIn', config);

  return (
    <div ref={ref} className={className}>
      {children}
    </div>
  );
};
