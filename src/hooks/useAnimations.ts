import { useEffect, useRef } from 'react';
import type { AnimationConfig } from '@/lib/types';
import * as animations from '@/lib/animations';

/**
 * Custom hook for applying animations to elements
 */
export function useAnimations() {
  return {
    fadeIn: animations.fadeIn,
    slideUp: animations.slideUp,
    slideDown: animations.slideDown,
    scaleIn: animations.scaleIn,
    staggerFadeIn: animations.staggerFadeIn,
    pulse: animations.pulse,
    drawLine: animations.drawLine,
    nodeEntrance: animations.nodeEntrance,
    fadeOut: animations.fadeOut,
    shake: animations.shake,
  };
}

/**
 * Hook to automatically animate an element on mount
 */
export function useAnimateOnMount(
  animationType: 'fadeIn' | 'slideUp' | 'slideDown' | 'scaleIn' = 'fadeIn',
  config?: Partial<AnimationConfig>
) {
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (ref.current) {
      const animationFn = animations[animationType];
      animationFn(ref.current, config);
    }
  }, [animationType, config]);

  return ref;
}

/**
 * Hook for stagger animation on a list of items
 */
export function useStaggerAnimation(
  items: any[],
  config?: Partial<AnimationConfig>
) {
  const containerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (containerRef.current && items.length > 0) {
      const children = containerRef.current.children;
      if (children.length > 0) {
        animations.staggerFadeIn(Array.from(children) as HTMLElement[], config);
      }
    }
  }, [items, config]);

  return containerRef;
}
