import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/** The current state of the router output after the restart operation. */
export const StateRestartRouterOutputResponse = {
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
export type StateRestartRouterOutputResponse =
  | (typeof StateRestartRouterOutputResponse)[keyof typeof StateRestartRouterOutputResponse]
  | (string & {});

export const stateRestartRouterOutputResponseSchema: EnumSchema<StateRestartRouterOutputResponse> =
  s.enumOf<StateRestartRouterOutputResponse>(StateRestartRouterOutputResponse);
