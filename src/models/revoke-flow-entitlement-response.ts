import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type RevokeFlowEntitlementResponse = {
  /** The ARN of the entitlement that was revoked. */
  entitlementArn?: string;
  /** The ARN of the flow that the entitlement was revoked from. */
  flowArn?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const revokeFlowEntitlementResponseSchema: Schema<RevokeFlowEntitlementResponse> =
  s.object<RevokeFlowEntitlementResponse>(
    {
      entitlementArn: s.optional(s.string()),
      flowArn: s.optional(s.string()),
      _keysMap: {
        entitlementArn: "EntitlementArn",
        flowArn: "FlowArn",
      },
    },
    { additionalProperties: s.json() },
  );
