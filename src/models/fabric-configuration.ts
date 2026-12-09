import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { recoveryLatencyModeSchema, type RecoveryLatencyMode } from "./recovery-latency-mode.js";

export type FabricConfiguration = {
  /**
   * The recovery latency mode for the router fabric connection. Valid values include the following:
   * BALANCED (default) – Optimizes for stream quality. LOW_LATENCY – Reduces latency at the
   * potential cost of stream quality under adverse network conditions.
   */
  recoveryLatencyMode: RecoveryLatencyMode;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const fabricConfigurationSchema: Schema<FabricConfiguration> = s.object<FabricConfiguration>(
  {
    recoveryLatencyMode: recoveryLatencyModeSchema,
    _keysMap: {
      recoveryLatencyMode: "RecoveryLatencyMode",
    },
  },
  { additionalProperties: s.json() },
);
