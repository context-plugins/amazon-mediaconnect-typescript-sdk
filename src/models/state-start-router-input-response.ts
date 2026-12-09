import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/** The current state of the router input after being started. */
export const StateStartRouterInputResponse = {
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
export type StateStartRouterInputResponse =
  | (typeof StateStartRouterInputResponse)[keyof typeof StateStartRouterInputResponse]
  | (string & {});

export const stateStartRouterInputResponseSchema: EnumSchema<StateStartRouterInputResponse> =
  s.enumOf<StateStartRouterInputResponse>(StateStartRouterInputResponse);
