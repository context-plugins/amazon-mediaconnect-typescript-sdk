import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/** The state of the instance. ACTIVE or INACTIVE. */
export const BridgePlacementVariantSqvzeh = {
  Available: "AVAILABLE",
  Locked: "LOCKED",
} as const;
export type BridgePlacementVariantSqvzeh =
  | (typeof BridgePlacementVariantSqvzeh)[keyof typeof BridgePlacementVariantSqvzeh]
  | (string & {});

export const bridgePlacementVariantSqvzehSchema: EnumSchema<BridgePlacementVariantSqvzeh> =
  s.enumOf<BridgePlacementVariantSqvzeh>(BridgePlacementVariantSqvzeh);
