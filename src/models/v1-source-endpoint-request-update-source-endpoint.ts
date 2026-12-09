import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  sourceEndpointConfigurationSchema,
  type SourceEndpointConfiguration,
} from "./source-endpoint-configuration.js";

export type V1SourceEndpointRequestUpdateSourceEndpoint = {
  /** A description to help you identify the source endpoint. */
  description?: string;
  /** Exactly one member is set. */
  configuration?: SourceEndpointConfiguration;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const v1SourceEndpointRequestUpdateSourceEndpointSchema: Schema<V1SourceEndpointRequestUpdateSourceEndpoint> =
  s.object<V1SourceEndpointRequestUpdateSourceEndpoint>(
    {
      description: s.optional(s.string()),
      configuration: s.optional(s.lazy(() => sourceEndpointConfigurationSchema)),
      _keysMap: {
        description: "Description",
        configuration: "Configuration",
      },
    },
    { additionalProperties: s.json() },
  );
