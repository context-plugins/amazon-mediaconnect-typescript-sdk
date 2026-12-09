import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { destinationEndpointSchema, type DestinationEndpoint } from "./destination-endpoint.js";

export type RegisterDestinationEndpointResponse = {
  destinationEndpoint: DestinationEndpoint;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const registerDestinationEndpointResponseSchema: Schema<RegisterDestinationEndpointResponse> =
  s.object<RegisterDestinationEndpointResponse>(
    {
      destinationEndpoint: destinationEndpointSchema,
      _keysMap: {
        destinationEndpoint: "DestinationEndpoint",
      },
    },
    { additionalProperties: s.json() },
  );
