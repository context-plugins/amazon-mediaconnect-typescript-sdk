import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { encryptionSchema, type Encryption } from "./encryption.js";
import { entitlementStatusSchema, type EntitlementStatus } from "./entitlement-status.js";

export type Entitlement = {
  /** Percentage from 0-100 of the data transfer cost to be billed to the subscriber. */
  dataTransferSubscriberFeePercent?: number;
  /** A description of the entitlement. */
  description?: string;
  encryption?: Encryption;
  /** The ARN of the entitlement. */
  entitlementArn: string;
  /** An indication of whether the entitlement is enabled. */
  entitlementStatus?: EntitlementStatus;
  /** The name of the entitlement. */
  name: string;
  /**
   * The Amazon Web Services account IDs that you want to share your content with. The receiving
   * accounts (subscribers) will be allowed to create their own flow using your content as the
   * source.
   */
  subscribers: string[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const entitlementSchema: Schema<Entitlement> = s.object<Entitlement>(
  {
    dataTransferSubscriberFeePercent: s.optional(s.int()),
    description: s.optional(s.string()),
    encryption: s.optional(s.lazy(() => encryptionSchema)),
    entitlementArn: s.string(),
    entitlementStatus: s.optional(s.lazy(() => entitlementStatusSchema)),
    name: s.string(),
    subscribers: s.array(s.string()),
    _keysMap: {
      dataTransferSubscriberFeePercent: "DataTransferSubscriberFeePercent",
      description: "Description",
      encryption: "Encryption",
      entitlementArn: "EntitlementArn",
      entitlementStatus: "EntitlementStatus",
      name: "Name",
      subscribers: "Subscribers",
    },
  },
  { additionalProperties: s.json() },
);
