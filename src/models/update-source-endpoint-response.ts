import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { sourceEndpointSchema, type SourceEndpoint } from "./source-endpoint.js";

export type UpdateSourceEndpointResponse = {
  sourceEndpoint: SourceEndpoint;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const updateSourceEndpointResponseSchema: Schema<UpdateSourceEndpointResponse> =
  s.object<UpdateSourceEndpointResponse>(
    {
      sourceEndpoint: sourceEndpointSchema,
      _keysMap: {
        sourceEndpoint: "SourceEndpoint",
      },
    },
    { additionalProperties: s.json() },
  );
