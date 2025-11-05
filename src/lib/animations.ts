import anime from 'animejs';
import type { AnimationConfig } from './types';

/**
 * Animation utilities using anime.js
 */

// Default animation configuration
const defaultConfig: AnimationConfig = {
  duration: 600,
  delay: 0,
  easing: 'easeOutQuad',
};

/**
 * Fade in animation
 */
export const fadeIn = (
  target: HTMLElement | string,
  config: Partial<AnimationConfig> = {}
) => {
  return anime({
    targets: target,
    opacity: [0, 1],
    duration: config.duration || defaultConfig.duration,
    delay: config.delay || defaultConfig.delay,
    easing: config.easing || defaultConfig.easing,
  });
};

/**
 * Slide up animation
 */
export const slideUp = (
  target: HTMLElement | string,
  config: Partial<AnimationConfig> = {}
) => {
  return anime({
    targets: target,
    opacity: [0, 1],
    translateY: [20, 0],
    duration: config.duration || defaultConfig.duration,
    delay: config.delay || defaultConfig.delay,
    easing: config.easing || defaultConfig.easing,
  });
};

/**
 * Slide down animation
 */
export const slideDown = (
  target: HTMLElement | string,
  config: Partial<AnimationConfig> = {}
) => {
  return anime({
    targets: target,
    opacity: [0, 1],
    translateY: [-20, 0],
    duration: config.duration || defaultConfig.duration,
    delay: config.delay || defaultConfig.delay,
    easing: config.easing || defaultConfig.easing,
  });
};

/**
 * Scale in animation
 */
export const scaleIn = (
  target: HTMLElement | string,
  config: Partial<AnimationConfig> = {}
) => {
  return anime({
    targets: target,
    opacity: [0, 1],
    scale: [0.8, 1],
    duration: config.duration || defaultConfig.duration,
    delay: config.delay || defaultConfig.delay,
    easing: config.easing || defaultConfig.easing,
  });
};

/**
 * Stagger animation for multiple elements
 */
export const staggerFadeIn = (
  targets: HTMLElement[] | string,
  config: Partial<AnimationConfig> = {}
) => {
  return anime({
    targets,
    opacity: [0, 1],
    translateY: [20, 0],
    duration: config.duration || defaultConfig.duration,
    delay: anime.stagger(100, { start: config.delay || 0 }),
    easing: config.easing || defaultConfig.easing,
  });
};

/**
 * Pulse animation for attention
 */
export const pulse = (
  target: HTMLElement | string,
  config: Partial<AnimationConfig> = {}
) => {
  return anime({
    targets: target,
    scale: [1, 1.05, 1],
    duration: config.duration || 1000,
    easing: 'easeInOutQuad',
    loop: true,
  });
};

/**
 * Draw line animation (for connections)
 */
export const drawLine = (
  target: HTMLElement | string,
  config: Partial<AnimationConfig> = {}
) => {
  return anime({
    targets: target,
    strokeDashoffset: [anime.setDashoffset, 0],
    duration: config.duration || 1500,
    delay: config.delay || defaultConfig.delay,
    easing: config.easing || 'easeInOutQuad',
  });
};

/**
 * Path node entrance animation
 */
export const nodeEntrance = (
  target: HTMLElement | string,
  config: Partial<AnimationConfig> = {}
) => {
  return anime
    .timeline({
      easing: config.easing || defaultConfig.easing,
    })
    .add({
      targets: target,
      opacity: [0, 1],
      scale: [0, 1],
      duration: config.duration || 500,
      delay: config.delay || 0,
    })
    .add({
      targets: target,
      rotateZ: [0, 360],
      duration: 300,
    }, '-=200');
};

/**
 * Remove/exit animation
 */
export const fadeOut = (
  target: HTMLElement | string,
  config: Partial<AnimationConfig> = {}
) => {
  return anime({
    targets: target,
    opacity: [1, 0],
    scale: [1, 0.8],
    duration: config.duration || 400,
    easing: 'easeInQuad',
  });
};

/**
 * Shake animation for errors
 */
export const shake = (target: HTMLElement | string) => {
  return anime({
    targets: target,
    translateX: [
      { value: -10, duration: 100 },
      { value: 10, duration: 100 },
      { value: -10, duration: 100 },
      { value: 10, duration: 100 },
      { value: 0, duration: 100 },
    ],
    easing: 'easeInOutQuad',
  });
};
