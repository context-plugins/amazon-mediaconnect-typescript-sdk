import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/** The desired state for the bridge. */
export const DesiredStateV1BridgesStateRequest = {
  Active: "ACTIVE",
  Standby: "STANDBY",
  Deleted: "DELETED",
} as const;
export type DesiredStateV1BridgesStateRequest =
  | (typeof DesiredStateV1BridgesStateRequest)[keyof typeof DesiredStateV1BridgesStateRequest]
  | (string & {});

export const desiredStateV1BridgesStateRequestSchema: EnumSchema<DesiredStateV1BridgesStateRequest> =
  s.enumOf<DesiredStateV1BridgesStateRequest>(DesiredStateV1BridgesStateRequest);
