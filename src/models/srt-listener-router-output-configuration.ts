import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  srtEncryptionConfigurationSchema,
  type SrtEncryptionConfiguration,
} from "./srt-encryption-configuration.js";

export type SrtListenerRouterOutputConfiguration = {
  /** The port number for the SRT protocol in listener mode. */
  port: number;
  /** The minimum latency in milliseconds for the SRT protocol in listener mode. */
  minimumLatencyMilliseconds: number;
  encryptionConfiguration?: SrtEncryptionConfiguration;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const srtListenerRouterOutputConfigurationSchema: Schema<SrtListenerRouterOutputConfiguration> =
  s.object<SrtListenerRouterOutputConfiguration>(
    {
      port: s.int(),
      minimumLatencyMilliseconds: s.int(),
      encryptionConfiguration: s.optional(s.lazy(() => srtEncryptionConfigurationSchema)),
      _keysMap: {
        port: "Port",
        minimumLatencyMilliseconds: "MinimumLatencyMilliseconds",
        encryptionConfiguration: "EncryptionConfiguration",
      },
    },
    { additionalProperties: s.json() },
  );
