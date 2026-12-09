import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/**
 * An indication of whether the new entitlement should be enabled or disabled as soon as it is
 * created. If you don’t specify the entitlementStatus field in your request, MediaConnect sets it
 * to ENABLED.
 */
export const EntitlementStatusGrantEntitlementRequest = {
  Enabled: "ENABLED",
  Disabled: "DISABLED",
} as const;
export type EntitlementStatusGrantEntitlementRequest =
  | (typeof EntitlementStatusGrantEntitlementRequest)[keyof typeof EntitlementStatusGrantEntitlementRequest]
  | (string & {});

export const entitlementStatusGrantEntitlementRequestSchema: EnumSchema<EntitlementStatusGrantEntitlementRequest> =
  s.enumOf<EntitlementStatusGrantEntitlementRequest>(EntitlementStatusGrantEntitlementRequest);
