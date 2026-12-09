import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { listedGatewayInstanceSchema, type ListedGatewayInstance } from "./listed-gateway-instance.js";

export type ListGatewayInstancesResponse = {
  /** A list of instance summaries. */
  instances?: ListedGatewayInstance[];
  /**
   * The token that identifies the batch of results that you want to see. For example, you submit a
   * ListInstances request with MaxResults set at 5. The service returns the first batch of results
   * (up to 5) and a NextToken value. To see the next batch of results, you can submit the
   * ListInstances request a second time and specify the NextToken value.
   */
  nextToken?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const listGatewayInstancesResponseSchema: Schema<ListGatewayInstancesResponse> =
  s.object<ListGatewayInstancesResponse>(
    {
      instances: s.optional(s.array(s.lazy(() => listedGatewayInstanceSchema))),
      nextToken: s.optional(s.string()),
      _keysMap: {
        instances: "Instances",
        nextToken: "NextToken",
      },
    },
    { additionalProperties: s.json() },
  );
