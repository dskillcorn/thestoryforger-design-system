/**
 * Motion durations and easings. Per docs/001-design-principles.md ("Movement has weight"),
 * heavier motions get longer durations and gentler easings; lighter motions are quick and snappy.
 */
export const duration = {
  instant: 80,
  light: 150,
  medium: 250,
  heavy: 400,
  massive: 600,
} as const;

export const easing = {
  standard: [0.4, 0, 0.2, 1],
  decelerate: [0, 0, 0.2, 1],
  accelerate: [0.4, 0, 1, 1],
  settle: [0.16, 1, 0.3, 1],
} as const;

export type DurationToken = keyof typeof duration;
export type EasingToken = keyof typeof easing;
