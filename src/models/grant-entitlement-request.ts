import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { encryptionSchema, type Encryption } from "./encryption.js";
import {
  entitlementStatusGrantEntitlementRequestSchema,
  type EntitlementStatusGrantEntitlementRequest,
} from "./entitlement-status-grant-entitlement-request.js";

export type GrantEntitlementRequest = {
  /** Percentage from 0-100 of the data transfer cost to be billed to the subscriber. */
  dataTransferSubscriberFeePercent?: number;
  /**
   * A description of the entitlement. This description appears only on the MediaConnect console and
   * will not be seen by the subscriber or end user.
   */
  description?: string;
  encryption?: Encryption;
  /**
   * An indication of whether the new entitlement should be enabled or disabled as soon as it is
   * created. If you don’t specify the entitlementStatus field in your request, MediaConnect sets it
   * to ENABLED.
   */
  entitlementStatus?: EntitlementStatusGrantEntitlementRequest;
  /** The name of the entitlement. This value must be unique within the current flow. */
  name?: string;
  /**
   * The Amazon Web Services account IDs that you want to share your content with. The receiving
   * accounts (subscribers) will be allowed to create their own flows using your content as the
   * source.
   */
  subscribers: string[];
  /** The key-value pairs that can be used to tag and organize the entitlement. */
  entitlementTags?: Record<string, string>;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const grantEntitlementRequestSchema: Schema<GrantEntitlementRequest> =
  s.object<GrantEntitlementRequest>(
    {
      dataTransferSubscriberFeePercent: s.optional(s.int()),
      description: s.optional(s.string()),
      encryption: s.optional(s.lazy(() => encryptionSchema)),
      entitlementStatus: s.optional(s.lazy(() => entitlementStatusGrantEntitlementRequestSchema)),
      name: s.optional(s.string()),
      subscribers: s.array(s.string()),
      entitlementTags: s.optional(s.record(s.string(), s.string())),
      _keysMap: {
        dataTransferSubscriberFeePercent: "DataTransferSubscriberFeePercent",
        description: "Description",
        encryption: "Encryption",
        entitlementStatus: "EntitlementStatus",
        name: "Name",
        subscribers: "Subscribers",
        entitlementTags: "EntitlementTags",
      },
    },
    { additionalProperties: s.json() },
  );
