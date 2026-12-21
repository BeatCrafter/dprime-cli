import { type FeatureKey } from "./FEATURES.js";

export type CreateOptions = {
  all?: boolean;
} & Partial<Record<FeatureKey, boolean>>;