import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/** The state of the router input. */
export const StateAwsMediaConnectDestinationendpointApi = {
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
export type StateAwsMediaConnectDestinationendpointApi =
  | (typeof StateAwsMediaConnectDestinationendpointApi)[keyof typeof StateAwsMediaConnectDestinationendpointApi]
  | (string & {});

export const stateAwsMediaConnectDestinationendpointApiSchema: EnumSchema<StateAwsMediaConnectDestinationendpointApi> =
  s.enumOf<StateAwsMediaConnectDestinationendpointApi>(StateAwsMediaConnectDestinationendpointApi);
