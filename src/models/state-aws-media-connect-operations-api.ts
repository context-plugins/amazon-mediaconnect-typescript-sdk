import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/** The current state of the router input. */
export const StateAwsMediaConnectOperationsApi = {
  Creating: "CREATING",
  Standby: "STANDBY",
  Starting: "STARTING",
  Active: "ACTIVE",
  Stopping: "STOPPING",
  Deleting: "DELETING",
  Updating: "UPDATING",
  Error: "ERROR",
  Recovering: "RECOVERING",
  Migrating: "MIGRATING",
} as const;
export type StateAwsMediaConnectOperationsApi =
  | (typeof StateAwsMediaConnectOperationsApi)[keyof typeof StateAwsMediaConnectOperationsApi]
  | (string & {});

export const stateAwsMediaConnectOperationsApiSchema: EnumSchema<StateAwsMediaConnectOperationsApi> =
  s.enumOf<StateAwsMediaConnectOperationsApi>(StateAwsMediaConnectOperationsApi);
