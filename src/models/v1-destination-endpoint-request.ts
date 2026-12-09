import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  destinationEndpointConfigurationSchema,
  type DestinationEndpointConfiguration,
} from "./destination-endpoint-configuration.js";

export type V1DestinationEndpointRequest = {
  /** A description to help you identify the destination endpoint. */
  description?: string;
  /** Exactly one member is set. */
  configuration: DestinationEndpointConfiguration;
  /**
   * The name of the Amazon Web Services Region in which to register the destination endpoint.
   * Defaults to the current region if not specified.
   */
  regionName?: string;
  /** The tags to apply to the destination endpoint. Each tag is a key-value pair. */
  tags?: Record<string, string>;
  /**
   * A unique, case-sensitive identifier that you provide to ensure the idempotency of the request.
   * If this token matches a previous request, the service ignores the request, but does not return
   * an error.
   */
  clientToken?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const v1DestinationEndpointRequestSchema: Schema<V1DestinationEndpointRequest> =
  s.object<V1DestinationEndpointRequest>(
    {
      description: s.optional(s.string()),
      configuration: destinationEndpointConfigurationSchema,
      regionName: s.optional(s.string()),
      tags: s.optional(s.record(s.string(), s.string())),
      clientToken: s.optional(s.string()),
      _keysMap: {
        description: "Description",
        configuration: "Configuration",
        regionName: "RegionName",
        tags: "Tags",
        clientToken: "ClientToken",
      },
    },
    { additionalProperties: s.json() },
  );
