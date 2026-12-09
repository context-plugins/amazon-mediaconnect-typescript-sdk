import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/** The current state of the router input after being stopped. */
export const StateStopRouterInputResponse = {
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
export type StateStopRouterInputResponse =
  | (typeof StateStopRouterInputResponse)[keyof typeof StateStopRouterInputResponse]
  | (string & {});

export const stateStopRouterInputResponseSchema: EnumSchema<StateStopRouterInputResponse> =
  s.enumOf<StateStopRouterInputResponse>(StateStopRouterInputResponse);
