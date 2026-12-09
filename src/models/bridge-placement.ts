import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/**
 * The availability of the instance to host new bridges. The bridgePlacement property can be LOCKED
 * or AVAILABLE. If it is LOCKED, no new bridges can be deployed to this instance. If it is
 * AVAILABLE, new bridges can be deployed to this instance.
 */
export const BridgePlacement = {
  Available: "AVAILABLE",
  Locked: "LOCKED",
} as const;
export type BridgePlacement = (typeof BridgePlacement)[keyof typeof BridgePlacement] | (string & {});

export const bridgePlacementSchema: EnumSchema<BridgePlacement> = s.enumOf<BridgePlacement>(BridgePlacement);
