import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  endpointEncryptionSecretConfigurationSchema,
  type EndpointEncryptionSecretConfiguration,
} from "./endpoint-encryption-secret-configuration.js";

export type SrtListenerStandardDestinationEndpointConfiguration = {
  /** The IP address on which the destination endpoint listens for incoming connections. */
  destinationAddress: string;
  /**
   * The port on which the destination endpoint listens for incoming connections. The valid range is
   * 0 to 65531.
   */
  destinationIngestPort: number;
  /**
   * The minimum latency, in milliseconds, for the SRT connection. The valid range is 10 to 10000.
   */
  minimumLatencyMilliseconds: number;
  /** The stream ID that identifies the content for the SRT connection. */
  streamId?: string;
  encryptionPassphrase?: EndpointEncryptionSecretConfiguration;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const srtListenerStandardDestinationEndpointConfigurationSchema: Schema<SrtListenerStandardDestinationEndpointConfiguration> =
  s.object<SrtListenerStandardDestinationEndpointConfiguration>(
    {
      destinationAddress: s.string(),
      destinationIngestPort: s.int(),
      minimumLatencyMilliseconds: s.int(),
      streamId: s.optional(s.string()),
      encryptionPassphrase: s.optional(s.lazy(() => endpointEncryptionSecretConfigurationSchema)),
      _keysMap: {
        destinationAddress: "DestinationAddress",
        destinationIngestPort: "DestinationIngestPort",
        minimumLatencyMilliseconds: "MinimumLatencyMilliseconds",
        streamId: "StreamId",
        encryptionPassphrase: "EncryptionPassphrase",
      },
    },
    { additionalProperties: s.json() },
  );
