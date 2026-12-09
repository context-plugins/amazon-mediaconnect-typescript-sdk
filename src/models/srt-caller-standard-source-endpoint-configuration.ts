import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  endpointEncryptionSecretConfigurationSchema,
  type EndpointEncryptionSecretConfiguration,
} from "./endpoint-encryption-secret-configuration.js";

export type SrtCallerStandardSourceEndpointConfiguration = {
  /**
   * The port on which the destination listens for the connection. The valid range is 3000 to 30000.
   */
  destinationIngestPort: number;
  /**
   * The minimum latency, in milliseconds, for the SRT connection. The valid range is 10 to 10000.
   */
  minimumLatencyMilliseconds: number;
  encryptionPassphrase?: EndpointEncryptionSecretConfiguration;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const srtCallerStandardSourceEndpointConfigurationSchema: Schema<SrtCallerStandardSourceEndpointConfiguration> =
  s.object<SrtCallerStandardSourceEndpointConfiguration>(
    {
      destinationIngestPort: s.int(),
      minimumLatencyMilliseconds: s.int(),
      encryptionPassphrase: s.optional(s.lazy(() => endpointEncryptionSecretConfigurationSchema)),
      _keysMap: {
        destinationIngestPort: "DestinationIngestPort",
        minimumLatencyMilliseconds: "MinimumLatencyMilliseconds",
        encryptionPassphrase: "EncryptionPassphrase",
      },
    },
    { additionalProperties: s.json() },
  );
