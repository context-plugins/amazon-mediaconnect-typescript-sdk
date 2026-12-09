import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  destinationEndpointConfigurationSchema,
  type DestinationEndpointConfiguration,
} from "./destination-endpoint-configuration.js";

export type V1DestinationEndpointRequestUpdateDestinationEndpoint = {
  /** A description to help you identify the destination endpoint. */
  description?: string;
  /** Exactly one member is set. */
  configuration?: DestinationEndpointConfiguration;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const v1DestinationEndpointRequestUpdateDestinationEndpointSchema: Schema<V1DestinationEndpointRequestUpdateDestinationEndpoint> =
  s.object<V1DestinationEndpointRequestUpdateDestinationEndpoint>(
    {
      description: s.optional(s.string()),
      configuration: s.optional(s.lazy(() => destinationEndpointConfigurationSchema)),
      _keysMap: {
        description: "Description",
        configuration: "Configuration",
      },
    },
    { additionalProperties: s.json() },
  );
