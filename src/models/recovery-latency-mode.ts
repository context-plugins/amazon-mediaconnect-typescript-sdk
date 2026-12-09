import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/**
 * The recovery latency mode for the router fabric connection. Valid values include the following:
 * BALANCED (default) – Optimizes for stream quality. LOW_LATENCY – Reduces latency at the potential
 * cost of stream quality under adverse network conditions.
 */
export const RecoveryLatencyMode = {
  Balanced: "BALANCED",
  LowLatency: "LOW_LATENCY",
} as const;
export type RecoveryLatencyMode =
  | (typeof RecoveryLatencyMode)[keyof typeof RecoveryLatencyMode]
  | (string & {});

export const recoveryLatencyModeSchema: EnumSchema<RecoveryLatencyMode> =
  s.enumOf<RecoveryLatencyMode>(RecoveryLatencyMode);
