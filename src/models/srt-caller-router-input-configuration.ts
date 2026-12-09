import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  srtDecryptionConfigurationSchema,
  type SrtDecryptionConfiguration,
} from "./srt-decryption-configuration.js";

export type SrtCallerRouterInputConfiguration = {
  /** The source IP address for the SRT protocol in caller mode. */
  sourceAddress: string;
  /** The source port number for the SRT protocol in caller mode. */
  sourcePort: number;
  /** The minimum latency in milliseconds for the SRT protocol in caller mode. */
  minimumLatencyMilliseconds: number;
  /** The stream ID for the SRT protocol in caller mode. */
  streamId?: string;
  decryptionConfiguration?: SrtDecryptionConfiguration;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const srtCallerRouterInputConfigurationSchema: Schema<SrtCallerRouterInputConfiguration> =
  s.object<SrtCallerRouterInputConfiguration>(
    {
      sourceAddress: s.string(),
      sourcePort: s.int(),
      minimumLatencyMilliseconds: s.int(),
      streamId: s.optional(s.string()),
      decryptionConfiguration: s.optional(s.lazy(() => srtDecryptionConfigurationSchema)),
      _keysMap: {
        sourceAddress: "SourceAddress",
        sourcePort: "SourcePort",
        minimumLatencyMilliseconds: "MinimumLatencyMilliseconds",
        streamId: "StreamId",
        decryptionConfiguration: "DecryptionConfiguration",
      },
    },
    { additionalProperties: s.json() },
  );
