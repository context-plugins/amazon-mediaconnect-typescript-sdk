import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  endpointEncryptionConfigurationSchema,
  type EndpointEncryptionConfiguration,
} from "./endpoint-encryption-configuration.js";
import { sourceEncryptionTypeSchema, type SourceEncryptionType } from "./source-encryption-type.js";
import { sourceEndpointTypeSchema, type SourceEndpointType } from "./source-endpoint-type.js";

export type StandardDestinationEndpointConnectionDetails = {
  /** The IP address of the source that is connected to the destination endpoint. */
  sourceIpAddress?: string;
  /** The port on which the source listens for the connection. */
  sourceListenerPort?: number;
  /** The type of encryption that the source uses for the connection. */
  sourceEncryptionType?: SourceEncryptionType;
  /** Exactly one member is set. */
  sourceEncryptionConfiguration?: EndpointEncryptionConfiguration;
  /** The type of the connected source endpoint. */
  sourceEndpointType?: SourceEndpointType;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const standardDestinationEndpointConnectionDetailsSchema: Schema<StandardDestinationEndpointConnectionDetails> =
  s.object<StandardDestinationEndpointConnectionDetails>(
    {
      sourceIpAddress: s.optional(s.string()),
      sourceListenerPort: s.optional(s.int()),
      sourceEncryptionType: s.optional(s.lazy(() => sourceEncryptionTypeSchema)),
      sourceEncryptionConfiguration: s.optional(s.lazy(() => endpointEncryptionConfigurationSchema)),
      sourceEndpointType: s.optional(s.lazy(() => sourceEndpointTypeSchema)),
      _keysMap: {
        sourceIpAddress: "SourceIpAddress",
        sourceListenerPort: "SourceListenerPort",
        sourceEncryptionType: "SourceEncryptionType",
        sourceEncryptionConfiguration: "SourceEncryptionConfiguration",
        sourceEndpointType: "SourceEndpointType",
      },
    },
    { additionalProperties: s.json() },
  );
