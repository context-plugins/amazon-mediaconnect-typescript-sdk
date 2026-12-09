import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/** The current state of the router output after being stopped. */
export const StateStopRouterOutputResponse = {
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
export type StateStopRouterOutputResponse =
  | (typeof StateStopRouterOutputResponse)[keyof typeof StateStopRouterOutputResponse]
  | (string & {});

export const stateStopRouterOutputResponseSchema: EnumSchema<StateStopRouterOutputResponse> =
  s.enumOf<StateStopRouterOutputResponse>(StateStopRouterOutputResponse);
