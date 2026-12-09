import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { listedEntitlementSchema, type ListedEntitlement } from "./listed-entitlement.js";

export type ListEntitlementsResponse = {
  /**
   * A list of entitlements that have been granted to you from other Amazon Web Services accounts.
   */
  entitlements?: ListedEntitlement[];
  /**
   * The token that identifies the batch of results that you want to see. For example, you submit a
   * ListEntitlements request with MaxResults set at 5. The service returns the first batch of
   * results (up to 5) and a NextToken value. To see the next batch of results, you can submit the
   * ListEntitlements request a second time and specify the NextToken value.
   */
  nextToken?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const listEntitlementsResponseSchema: Schema<ListEntitlementsResponse> =
  s.object<ListEntitlementsResponse>(
    {
      entitlements: s.optional(s.array(s.lazy(() => listedEntitlementSchema))),
      nextToken: s.optional(s.string()),
      _keysMap: {
        entitlements: "Entitlements",
        nextToken: "NextToken",
      },
    },
    { additionalProperties: s.json() },
  );
