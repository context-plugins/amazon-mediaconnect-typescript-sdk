import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { entitlementSchema, type Entitlement } from "./entitlement.js";

export type GrantFlowEntitlementsResponse = {
  /** The entitlements that were just granted. */
  entitlements?: Entitlement[];
  /** The ARN of the flow that these entitlements were granted to. */
  flowArn?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const grantFlowEntitlementsResponseSchema: Schema<GrantFlowEntitlementsResponse> =
  s.object<GrantFlowEntitlementsResponse>(
    {
      entitlements: s.optional(s.array(s.lazy(() => entitlementSchema))),
      flowArn: s.optional(s.string()),
      _keysMap: {
        entitlements: "Entitlements",
        flowArn: "FlowArn",
      },
    },
    { additionalProperties: s.json() },
  );
