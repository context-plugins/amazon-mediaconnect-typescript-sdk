import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/**
 * The current state of the deleted router output, indicating where it is in the deletion process.
 */
export const StateDeleteRouterOutputResponse = {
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
export type StateDeleteRouterOutputResponse =
  | (typeof StateDeleteRouterOutputResponse)[keyof typeof StateDeleteRouterOutputResponse]
  | (string & {});

export const stateDeleteRouterOutputResponseSchema: EnumSchema<StateDeleteRouterOutputResponse> =
  s.enumOf<StateDeleteRouterOutputResponse>(StateDeleteRouterOutputResponse);
