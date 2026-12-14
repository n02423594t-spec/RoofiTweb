import type { Transition } from "framer-motion";

export const motionDurations = {
  fast: 0.4,
  default: 0.56,
  slow: 0.72,
} as const;

export const motionEase = [0.22, 1, 0.36, 1] as const;

export const defaultTransition: Transition = {
  duration: motionDurations.default,
  ease: motionEase,
};

export const slowTransition: Transition = {
  duration: motionDurations.slow,
  ease: motionEase,
};

export const fastTransition: Transition = {
  duration: motionDurations.fast,
  ease: motionEase,
};

export const defaultViewport = {
  once: true,
  amount: 0.2,
  margin: "0px 0px -60px 0px",
} as const;
