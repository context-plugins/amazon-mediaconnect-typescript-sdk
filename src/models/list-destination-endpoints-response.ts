import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  listedDestinationEndpointSchema,
  type ListedDestinationEndpoint,
} from "./listed-destination-endpoint.js";

export type ListDestinationEndpointsResponse = {
  /** The destination endpoints that match the request. */
  destinationEndpoints: ListedDestinationEndpoint[];
  /**
   * The token to use in the next request to retrieve the next page of results. This value is null
   * when there are no more results to return.
   */
  nextToken?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const listDestinationEndpointsResponseSchema: Schema<ListDestinationEndpointsResponse> =
  s.object<ListDestinationEndpointsResponse>(
    {
      destinationEndpoints: s.array(s.lazy(() => listedDestinationEndpointSchema)),
      nextToken: s.optional(s.string()),
      _keysMap: {
        destinationEndpoints: "DestinationEndpoints",
        nextToken: "NextToken",
      },
    },
    { additionalProperties: s.json() },
  );
