import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { listedBridgeSchema, type ListedBridge } from "./listed-bridge.js";

export type ListBridgesResponse = {
  /** A list of bridge summaries. */
  bridges?: ListedBridge[];
  /**
   * The token that identifies the batch of results that you want to see. For example, you submit a
   * ListBridges request with MaxResults set at 5. The service returns the first batch of results
   * (up to 5) and a NextToken value. To see the next batch of results, you can submit the
   * ListBridges request a second time and specify the NextToken value.
   */
  nextToken?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const listBridgesResponseSchema: Schema<ListBridgesResponse> = s.object<ListBridgesResponse>(
  {
    bridges: s.optional(s.array(s.lazy(() => listedBridgeSchema))),
    nextToken: s.optional(s.string()),
    _keysMap: {
      bridges: "Bridges",
      nextToken: "NextToken",
    },
  },
  { additionalProperties: s.json() },
);
