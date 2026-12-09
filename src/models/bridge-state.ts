import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/** The state of the bridge. */
export const BridgeState = {
  Creating: "CREATING",
  Standby: "STANDBY",
  Starting: "STARTING",
  Deploying: "DEPLOYING",
  Active: "ACTIVE",
  Stopping: "STOPPING",
  Deleting: "DELETING",
  Deleted: "DELETED",
  StartFailed: "START_FAILED",
  StartPending: "START_PENDING",
  StopFailed: "STOP_FAILED",
  Updating: "UPDATING",
} as const;
export type BridgeState = (typeof BridgeState)[keyof typeof BridgeState] | (string & {});

export const bridgeStateSchema: EnumSchema<BridgeState> = s.enumOf<BridgeState>(BridgeState);
