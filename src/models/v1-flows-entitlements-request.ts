import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { grantEntitlementRequestSchema, type GrantEntitlementRequest } from "./grant-entitlement-request.js";

export type V1FlowsEntitlementsRequest = {
  /** The list of entitlements that you want to grant. */
  entitlements: GrantEntitlementRequest[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const v1FlowsEntitlementsRequestSchema: Schema<V1FlowsEntitlementsRequest> =
  s.object<V1FlowsEntitlementsRequest>(
    {
      entitlements: s.array(s.lazy(() => grantEntitlementRequestSchema)),
      _keysMap: {
        entitlements: "Entitlements",
      },
    },
    { additionalProperties: s.json() },
  );
