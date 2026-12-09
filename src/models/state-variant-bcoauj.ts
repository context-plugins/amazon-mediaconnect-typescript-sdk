import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/** The overall state of the router output. */
export const StateVariantBcoauj = {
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
export type StateVariantBcoauj = (typeof StateVariantBcoauj)[keyof typeof StateVariantBcoauj] | (string & {});

export const stateVariantBcoaujSchema: EnumSchema<StateVariantBcoauj> =
  s.enumOf<StateVariantBcoauj>(StateVariantBcoauj);
