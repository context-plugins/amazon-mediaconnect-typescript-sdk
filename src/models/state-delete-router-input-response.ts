import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/**
 * The current state of the deleted router input, indicating where it is in the deletion process.
 */
export const StateDeleteRouterInputResponse = {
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
export type StateDeleteRouterInputResponse =
  | (typeof StateDeleteRouterInputResponse)[keyof typeof StateDeleteRouterInputResponse]
  | (string & {});

export const stateDeleteRouterInputResponseSchema: EnumSchema<StateDeleteRouterInputResponse> =
  s.enumOf<StateDeleteRouterInputResponse>(StateDeleteRouterInputResponse);
