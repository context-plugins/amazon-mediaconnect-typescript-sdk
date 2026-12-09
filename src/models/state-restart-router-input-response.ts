import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/** The current state of the router input after the restart operation. */
export const StateRestartRouterInputResponse = {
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
export type StateRestartRouterInputResponse =
  | (typeof StateRestartRouterInputResponse)[keyof typeof StateRestartRouterInputResponse]
  | (string & {});

export const stateRestartRouterInputResponseSchema: EnumSchema<StateRestartRouterInputResponse> =
  s.enumOf<StateRestartRouterInputResponse>(StateRestartRouterInputResponse);
