import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  sourceEndpointConfigurationSchema,
  type SourceEndpointConfiguration,
} from "./source-endpoint-configuration.js";

export type V1SourceEndpointRequest = {
  /**
   * The name of the Amazon Web Services Region in which to register the source endpoint. Defaults
   * to the current region if not specified.
   */
  regionName?: string;
  /** A description to help you identify the source endpoint. */
  description?: string;
  /** Exactly one member is set. */
  configuration: SourceEndpointConfiguration;
  /** The tags to apply to the source endpoint. Each tag is a key-value pair. */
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

export const v1SourceEndpointRequestSchema: Schema<V1SourceEndpointRequest> =
  s.object<V1SourceEndpointRequest>(
    {
      regionName: s.optional(s.string()),
      description: s.optional(s.string()),
      configuration: sourceEndpointConfigurationSchema,
      tags: s.optional(s.record(s.string(), s.string())),
      clientToken: s.optional(s.string()),
      _keysMap: {
        regionName: "RegionName",
        description: "Description",
        configuration: "Configuration",
        tags: "Tags",
        clientToken: "ClientToken",
      },
    },
    { additionalProperties: s.json() },
  );
