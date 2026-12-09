import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  endpointEncryptionSecretConfigurationSchema,
  type EndpointEncryptionSecretConfiguration,
} from "./endpoint-encryption-secret-configuration.js";

export type SrtListenerStandardSourceEndpointConfiguration = {
  /**
   * The port that the source endpoint listens on for incoming connections. The valid range is 1024
   * to 65535.
   */
  sourceListenerPort: number;
  /** The IP address that the source endpoint listens on for incoming connections. */
  sourceAddress: string;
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

export const srtListenerStandardSourceEndpointConfigurationSchema: Schema<SrtListenerStandardSourceEndpointConfiguration> =
  s.object<SrtListenerStandardSourceEndpointConfiguration>(
    {
      sourceListenerPort: s.int(),
      sourceAddress: s.string(),
      minimumLatencyMilliseconds: s.int(),
      streamId: s.optional(s.string()),
      encryptionPassphrase: s.optional(s.lazy(() => endpointEncryptionSecretConfigurationSchema)),
      _keysMap: {
        sourceListenerPort: "SourceListenerPort",
        sourceAddress: "SourceAddress",
        minimumLatencyMilliseconds: "MinimumLatencyMilliseconds",
        streamId: "StreamId",
        encryptionPassphrase: "EncryptionPassphrase",
      },
    },
    { additionalProperties: s.json() },
  );
