import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/**
 * An indication of whether you want to enable the entitlement to allow access, or disable it to
 * stop streaming content to the subscriber’s flow temporarily. If you don’t specify the
 * entitlementStatus field in your request, MediaConnect leaves the value unchanged.
 */
export const EntitlementStatusV1FlowsEntitlementsRequest = {
  Enabled: "ENABLED",
  Disabled: "DISABLED",
} as const;
export type EntitlementStatusV1FlowsEntitlementsRequest =
  | (typeof EntitlementStatusV1FlowsEntitlementsRequest)[keyof typeof EntitlementStatusV1FlowsEntitlementsRequest]
  | (string & {});

export const entitlementStatusV1FlowsEntitlementsRequestSchema: EnumSchema<EntitlementStatusV1FlowsEntitlementsRequest> =
  s.enumOf<EntitlementStatusV1FlowsEntitlementsRequest>(EntitlementStatusV1FlowsEntitlementsRequest);
