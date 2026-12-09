import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  destinationDecryptionTypeSchema,
  type DestinationDecryptionType,
} from "./destination-decryption-type.js";
import { destinationEndpointTypeSchema, type DestinationEndpointType } from "./destination-endpoint-type.js";
import {
  endpointEncryptionConfigurationSchema,
  type EndpointEncryptionConfiguration,
} from "./endpoint-encryption-configuration.js";

export type StandardSourceEndpointConnectionDetails = {
  /** The IP address of the destination that receives the content. */
  destinationIpAddress?: string;
  /** The port on the destination that receives the content. */
  destinationIngestPort?: number;
  /** The type of decryption that the destination uses for the connection. */
  destinationDecryptionType?: DestinationDecryptionType;
  /** Exactly one member is set. */
  destinationDecryptionConfiguration?: EndpointEncryptionConfiguration;
  /** The type of the connected destination endpoint. */
  destinationEndpointType?: DestinationEndpointType;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const standardSourceEndpointConnectionDetailsSchema: Schema<StandardSourceEndpointConnectionDetails> =
  s.object<StandardSourceEndpointConnectionDetails>(
    {
      destinationIpAddress: s.optional(s.string()),
      destinationIngestPort: s.optional(s.int()),
      destinationDecryptionType: s.optional(s.lazy(() => destinationDecryptionTypeSchema)),
      destinationDecryptionConfiguration: s.optional(s.lazy(() => endpointEncryptionConfigurationSchema)),
      destinationEndpointType: s.optional(s.lazy(() => destinationEndpointTypeSchema)),
      _keysMap: {
        destinationIpAddress: "DestinationIpAddress",
        destinationIngestPort: "DestinationIngestPort",
        destinationDecryptionType: "DestinationDecryptionType",
        destinationDecryptionConfiguration: "DestinationDecryptionConfiguration",
        destinationEndpointType: "DestinationEndpointType",
      },
    },
    { additionalProperties: s.json() },
  );
