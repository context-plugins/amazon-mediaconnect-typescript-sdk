import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { entitlementSchema, type Entitlement } from "./entitlement.js";

export type UpdateFlowEntitlementResponse = {
  entitlement?: Entitlement;
  /** The ARN of the flow that this entitlement was granted on. */
  flowArn?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const updateFlowEntitlementResponseSchema: Schema<UpdateFlowEntitlementResponse> =
  s.object<UpdateFlowEntitlementResponse>(
    {
      entitlement: s.optional(s.lazy(() => entitlementSchema)),
      flowArn: s.optional(s.string()),
      _keysMap: {
        entitlement: "Entitlement",
        flowArn: "FlowArn",
      },
    },
    { additionalProperties: s.json() },
  );
