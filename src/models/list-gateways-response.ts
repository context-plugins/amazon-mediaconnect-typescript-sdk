import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { listedGatewaySchema, type ListedGateway } from "./listed-gateway.js";

export type ListGatewaysResponse = {
  /** A list of gateway summaries. */
  gateways?: ListedGateway[];
  /**
   * The token that identifies the batch of results that you want to see. For example, you submit a
   * ListGateways request with MaxResults set at 5. The service returns the first batch of results
   * (up to 5) and a NextToken value. To see the next batch of results, you can submit the
   * ListGateways request a second time and specify the NextToken value.
   */
  nextToken?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const listGatewaysResponseSchema: Schema<ListGatewaysResponse> = s.object<ListGatewaysResponse>(
  {
    gateways: s.optional(s.array(s.lazy(() => listedGatewaySchema))),
    nextToken: s.optional(s.string()),
    _keysMap: {
      gateways: "Gateways",
      nextToken: "NextToken",
    },
  },
  { additionalProperties: s.json() },
);
