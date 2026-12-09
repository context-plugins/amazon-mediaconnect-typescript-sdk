import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  batchGetDestinationEndpointErrorSchema,
  type BatchGetDestinationEndpointError,
} from "./batch-get-destination-endpoint-error.js";
import { destinationEndpointSchema, type DestinationEndpoint } from "./destination-endpoint.js";

export type BatchGetDestinationEndpointResponse = {
  /** The destination endpoints that MediaConnect successfully retrieved. */
  destinationEndpoints: DestinationEndpoint[];
  /** The errors for any destination endpoints that MediaConnect couldn't retrieve. */
  errors: BatchGetDestinationEndpointError[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const batchGetDestinationEndpointResponseSchema: Schema<BatchGetDestinationEndpointResponse> =
  s.object<BatchGetDestinationEndpointResponse>(
    {
      destinationEndpoints: s.array(s.lazy(() => destinationEndpointSchema)),
      errors: s.array(s.lazy(() => batchGetDestinationEndpointErrorSchema)),
      _keysMap: {
        destinationEndpoints: "DestinationEndpoints",
        errors: "Errors",
      },
    },
    { additionalProperties: s.json() },
  );
