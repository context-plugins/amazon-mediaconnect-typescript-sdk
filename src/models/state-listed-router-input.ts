import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/** The overall state of the router input. */
export const StateListedRouterInput = {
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
export type StateListedRouterInput =
  | (typeof StateListedRouterInput)[keyof typeof StateListedRouterInput]
  | (string & {});

export const stateListedRouterInputSchema: EnumSchema<StateListedRouterInput> =
  s.enumOf<StateListedRouterInput>(StateListedRouterInput);
