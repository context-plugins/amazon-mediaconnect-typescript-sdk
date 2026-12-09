import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/** An indication of whether the entitlement is enabled. */
export const EntitlementStatus = {
  Enabled: "ENABLED",
  Disabled: "DISABLED",
} as const;
export type EntitlementStatus = (typeof EntitlementStatus)[keyof typeof EntitlementStatus] | (string & {});

export const entitlementStatusSchema: EnumSchema<EntitlementStatus> =
  s.enumOf<EntitlementStatus>(EntitlementStatus);
