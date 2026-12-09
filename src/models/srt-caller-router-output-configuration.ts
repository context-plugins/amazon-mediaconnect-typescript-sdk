import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  srtEncryptionConfigurationSchema,
  type SrtEncryptionConfiguration,
} from "./srt-encryption-configuration.js";

export type SrtCallerRouterOutputConfiguration = {
  /** The destination IP address for the SRT protocol in caller mode. */
  destinationAddress: string;
  /** The destination port number for the SRT protocol in caller mode. */
  destinationPort: number;
  /** The minimum latency in milliseconds for the SRT protocol in caller mode. */
  minimumLatencyMilliseconds: number;
  /** The stream ID for the SRT protocol in caller mode. */
  streamId?: string;
  encryptionConfiguration?: SrtEncryptionConfiguration;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const srtCallerRouterOutputConfigurationSchema: Schema<SrtCallerRouterOutputConfiguration> =
  s.object<SrtCallerRouterOutputConfiguration>(
    {
      destinationAddress: s.string(),
      destinationPort: s.int(),
      minimumLatencyMilliseconds: s.int(),
      streamId: s.optional(s.string()),
      encryptionConfiguration: s.optional(s.lazy(() => srtEncryptionConfigurationSchema)),
      _keysMap: {
        destinationAddress: "DestinationAddress",
        destinationPort: "DestinationPort",
        minimumLatencyMilliseconds: "MinimumLatencyMilliseconds",
        streamId: "StreamId",
        encryptionConfiguration: "EncryptionConfiguration",
      },
    },
    { additionalProperties: s.json() },
  );
