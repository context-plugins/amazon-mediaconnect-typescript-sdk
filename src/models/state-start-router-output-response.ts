import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/** The current state of the router output after being started. */
export const StateStartRouterOutputResponse = {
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
export type StateStartRouterOutputResponse =
  | (typeof StateStartRouterOutputResponse)[keyof typeof StateStartRouterOutputResponse]
  | (string & {});

export const stateStartRouterOutputResponseSchema: EnumSchema<StateStartRouterOutputResponse> =
  s.enumOf<StateStartRouterOutputResponse>(StateStartRouterOutputResponse);
