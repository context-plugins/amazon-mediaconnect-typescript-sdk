import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type ListedEntitlement = {
  /** Percentage from 0-100 of the data transfer cost to be billed to the subscriber. */
  dataTransferSubscriberFeePercent?: number;
  /** The ARN of the entitlement. */
  entitlementArn: string;
  /** The name of the entitlement. */
  entitlementName: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const listedEntitlementSchema: Schema<ListedEntitlement> = s.object<ListedEntitlement>(
  {
    dataTransferSubscriberFeePercent: s.optional(s.int()),
    entitlementArn: s.string(),
    entitlementName: s.string(),
    _keysMap: {
      dataTransferSubscriberFeePercent: "DataTransferSubscriberFeePercent",
      entitlementArn: "EntitlementArn",
      entitlementName: "EntitlementName",
    },
  },
  { additionalProperties: s.json() },
);
