import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  batchGetSourceEndpointErrorSchema,
  type BatchGetSourceEndpointError,
} from "./batch-get-source-endpoint-error.js";
import { sourceEndpointSchema, type SourceEndpoint } from "./source-endpoint.js";

export type BatchGetSourceEndpointResponse = {
  /** The source endpoints that MediaConnect successfully retrieved. */
  sourceEndpoints: SourceEndpoint[];
  /** The errors for any source endpoints that MediaConnect couldn't retrieve. */
  errors: BatchGetSourceEndpointError[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const batchGetSourceEndpointResponseSchema: Schema<BatchGetSourceEndpointResponse> =
  s.object<BatchGetSourceEndpointResponse>(
    {
      sourceEndpoints: s.array(s.lazy(() => sourceEndpointSchema)),
      errors: s.array(s.lazy(() => batchGetSourceEndpointErrorSchema)),
      _keysMap: {
        sourceEndpoints: "SourceEndpoints",
        errors: "Errors",
      },
    },
    { additionalProperties: s.json() },
  );
