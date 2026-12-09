import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  srtDecryptionConfigurationSchema,
  type SrtDecryptionConfiguration,
} from "./srt-decryption-configuration.js";

export type SrtListenerRouterInputConfiguration = {
  /** The port number for the SRT protocol in listener mode. */
  port: number;
  /** The minimum latency in milliseconds for the SRT protocol in listener mode. */
  minimumLatencyMilliseconds: number;
  decryptionConfiguration?: SrtDecryptionConfiguration;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const srtListenerRouterInputConfigurationSchema: Schema<SrtListenerRouterInputConfiguration> =
  s.object<SrtListenerRouterInputConfiguration>(
    {
      port: s.int(),
      minimumLatencyMilliseconds: s.int(),
      decryptionConfiguration: s.optional(s.lazy(() => srtDecryptionConfigurationSchema)),
      _keysMap: {
        port: "Port",
        minimumLatencyMilliseconds: "MinimumLatencyMilliseconds",
        decryptionConfiguration: "DecryptionConfiguration",
      },
    },
    { additionalProperties: s.json() },
  );
