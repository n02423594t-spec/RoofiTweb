import type { Variants } from "framer-motion";
import {
  cardStagger,
  cardStaggerItem,
  fadeLeft,
  fadeRight,
  fadeUp,
  heroReveal,
  imageReveal,
  navigationReveal,
  reducedMotionVariants,
  scale,
  scrollReveal,
  sectionReveal,
} from "./variants";

export type MotionPreset =
  | "fadeUp"
  | "fadeLeft"
  | "fadeRight"
  | "scale"
  | "heroReveal"
  | "cardStagger"
  | "cardStaggerItem"
  | "imageReveal"
  | "scrollReveal"
  | "navigationReveal"
  | "sectionReveal";

export const motionPresets: Record<MotionPreset, Variants> = {
  fadeUp,
  fadeLeft,
  fadeRight,
  scale,
  heroReveal,
  cardStagger,
  cardStaggerItem,
  imageReveal,
  scrollReveal,
  navigationReveal,
  sectionReveal,
};

export function getMotionPreset(preset: MotionPreset, reducedMotion?: boolean) {
  return reducedMotion ? reducedMotionVariants : motionPresets[preset];
}
