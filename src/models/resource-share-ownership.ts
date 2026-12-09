import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/**
 * Indicates whether this account owns the destination endpoint or consumes it from another account
 * through RAM.
 */
export const ResourceShareOwnership = {
  Owned: "OWNED",
  Consumed: "CONSUMED",
} as const;
export type ResourceShareOwnership =
  | (typeof ResourceShareOwnership)[keyof typeof ResourceShareOwnership]
  | (string & {});

export const resourceShareOwnershipSchema: EnumSchema<ResourceShareOwnership> =
  s.enumOf<ResourceShareOwnership>(ResourceShareOwnership);
