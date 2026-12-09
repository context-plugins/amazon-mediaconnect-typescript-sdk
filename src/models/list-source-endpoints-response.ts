import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { listedSourceEndpointSchema, type ListedSourceEndpoint } from "./listed-source-endpoint.js";

export type ListSourceEndpointsResponse = {
  /** The source endpoints that match the request. */
  sourceEndpoints: ListedSourceEndpoint[];
  /**
   * The token to use in the next request to retrieve the next page of results. This value is null
   * when there are no more results to return.
   */
  nextToken?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const listSourceEndpointsResponseSchema: Schema<ListSourceEndpointsResponse> =
  s.object<ListSourceEndpointsResponse>(
    {
      sourceEndpoints: s.array(s.lazy(() => listedSourceEndpointSchema)),
      nextToken: s.optional(s.string()),
      _keysMap: {
        sourceEndpoints: "SourceEndpoints",
        nextToken: "NextToken",
      },
    },
    { additionalProperties: s.json() },
  );
