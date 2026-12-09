import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/** The state of the router output. */
export const StateRouterOutputSourceEndpointAssociatedResourceDetails = {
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
export type StateRouterOutputSourceEndpointAssociatedResourceDetails =
  | (typeof StateRouterOutputSourceEndpointAssociatedResourceDetails)[keyof typeof StateRouterOutputSourceEndpointAssociatedResourceDetails]
  | (string & {});

export const stateRouterOutputSourceEndpointAssociatedResourceDetailsSchema: EnumSchema<StateRouterOutputSourceEndpointAssociatedResourceDetails> =
  s.enumOf<StateRouterOutputSourceEndpointAssociatedResourceDetails>(
    StateRouterOutputSourceEndpointAssociatedResourceDetails,
  );
