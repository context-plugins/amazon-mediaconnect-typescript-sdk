import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  entitlementStatusV1FlowsEntitlementsRequestSchema,
  type EntitlementStatusV1FlowsEntitlementsRequest,
} from "./entitlement-status-v1-flows-entitlements-request.js";
import { updateEncryptionSchema, type UpdateEncryption } from "./update-encryption.js";

export type V1FlowsEntitlementsRequestUpdateFlowEntitlement = {
  /**
   * A description of the entitlement. This description appears only on the MediaConnect console and
   * will not be seen by the subscriber or end user.
   */
  description?: string;
  encryption?: UpdateEncryption;
  /**
   * An indication of whether you want to enable the entitlement to allow access, or disable it to
   * stop streaming content to the subscriber’s flow temporarily. If you don’t specify the
   * entitlementStatus field in your request, MediaConnect leaves the value unchanged.
   */
  entitlementStatus?: EntitlementStatusV1FlowsEntitlementsRequest;
  /**
   * The Amazon Web Services account IDs that you want to share your content with. The receiving
   * accounts (subscribers) will be allowed to create their own flow using your content as the
   * source.
   */
  subscribers?: string[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const v1FlowsEntitlementsRequestUpdateFlowEntitlementSchema: Schema<V1FlowsEntitlementsRequestUpdateFlowEntitlement> =
  s.object<V1FlowsEntitlementsRequestUpdateFlowEntitlement>(
    {
      description: s.optional(s.string()),
      encryption: s.optional(s.lazy(() => updateEncryptionSchema)),
      entitlementStatus: s.optional(s.lazy(() => entitlementStatusV1FlowsEntitlementsRequestSchema)),
      subscribers: s.optional(s.array(s.string())),
      _keysMap: {
        description: "Description",
        encryption: "Encryption",
        entitlementStatus: "EntitlementStatus",
        subscribers: "Subscribers",
      },
    },
    { additionalProperties: s.json() },
  );
