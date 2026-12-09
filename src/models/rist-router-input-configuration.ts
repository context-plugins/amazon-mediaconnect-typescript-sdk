import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type RistRouterInputConfiguration = {
  /** The port number used for the RIST protocol in the router input configuration. */
  port: number;
  /**
   * The recovery latency in milliseconds for the RIST protocol in the router input configuration.
   */
  recoveryLatencyMilliseconds: number;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const ristRouterInputConfigurationSchema: Schema<RistRouterInputConfiguration> =
  s.object<RistRouterInputConfiguration>(
    {
      port: s.int(),
      recoveryLatencyMilliseconds: s.int(),
      _keysMap: {
        port: "Port",
        recoveryLatencyMilliseconds: "RecoveryLatencyMilliseconds",
      },
    },
    { additionalProperties: s.json() },
  );
