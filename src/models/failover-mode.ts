import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/**
 * The type of failover you choose for this flow. MERGE combines the source streams into a single
 * stream, allowing graceful recovery from any single-source loss. FAILOVER allows switching between
 * different streams.
 */
export const FailoverMode = {
  Merge: "MERGE",
  Failover: "FAILOVER",
} as const;
export type FailoverMode = (typeof FailoverMode)[keyof typeof FailoverMode] | (string & {});

export const failoverModeSchema: EnumSchema<FailoverMode> = s.enumOf<FailoverMode>(FailoverMode);
