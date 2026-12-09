import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { failoverModeSchema, type FailoverMode } from "./failover-mode.js";
import { sourcePrioritySchema, type SourcePriority } from "./source-priority.js";
import { stateVariantBurwnuSchema, type StateVariantBurwnu } from "./state-variant-burwnu.js";

export type UpdateFailoverConfigAwsMediaConnectFlowsApi = {
  /**
   * The type of failover you choose for this flow. MERGE combines the source streams into a single
   * stream, allowing graceful recovery from any single-source loss. FAILOVER allows switching
   * between different streams.
   */
  failoverMode?: FailoverMode;
  /** Recovery window time to look for dash-7 packets. */
  recoveryWindow?: number;
  sourcePriority?: SourcePriority;
  /**
   * The state of source failover on the flow. If the state is inactive, the flow can have only one
   * source. If the state is active, the flow can have one or two sources.
   */
  state?: StateVariantBurwnu;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const updateFailoverConfigAwsMediaConnectFlowsApiSchema: Schema<UpdateFailoverConfigAwsMediaConnectFlowsApi> =
  s.object<UpdateFailoverConfigAwsMediaConnectFlowsApi>(
    {
      failoverMode: s.optional(s.lazy(() => failoverModeSchema)),
      recoveryWindow: s.optional(s.int()),
      sourcePriority: s.optional(s.lazy(() => sourcePrioritySchema)),
      state: s.optional(s.lazy(() => stateVariantBurwnuSchema)),
      _keysMap: {
        failoverMode: "FailoverMode",
        recoveryWindow: "RecoveryWindow",
        sourcePriority: "SourcePriority",
        state: "State",
      },
    },
    { additionalProperties: s.json() },
  );
